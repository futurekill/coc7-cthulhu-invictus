# Plan: interface themes ("skins") — revision 3 (after Codex rounds 1–2)

Repo: `coc7-cthulhu-invictus/` (module 0.3.0, sheet fix at 26526a6). Target: Foundry 13.351 + CoC7 9.2.
Approved mock-ups (2026-12-05): `../design/theme-samples/` (`themes.css`, `fonts.css`, `laurel.svg`,
`DIRECTION.md`, `shots/`). Pattern: SR2E `module/theme-classes.mjs` + `css/sr2e-skins.css` (read-only reference).

## Goal
Each player picks an interface theme for their own screen. Five themes (Imperial, Scriptorium, Legion, Mosaic,
Tenebrae) plus Default. A second setting picks "Colours only" or "Full skin" (fonts, sidebar, chat cards, one
signature move). Default is today's look, byte-for-byte the same CSS result.

## Facts the design relies on (verified on the samples, live Foundry 13.351 + CoC7 9.2)
- Foundry adds module stylesheets inside `@layer modules`, above CoC7's `system` layer. A file that itself wraps
  its rules in `@layer modules {}` would land in a nested `modules.modules` sub-layer, which loses to the
  unlayered rules of `invictus.css`. So the shipped files have **no** `@layer` wrapper.
- `body` has `theme-light`/`theme-dark` from Foundry's interface colour scheme; apps carry `.themed.theme-*`.
  The chat log stays `.chat-log.themed.theme-light` even in a dark interface.
- CoC7 9.2 palette variables used: `--color-text`, `--color-labels`, `--color-highlight`, `--color-interact`,
  `--main-sheet-front-color`, `--color-sheet-front`, `--color-tint`, `--color-table-row`, `--background-sheet`,
  `--input-*`; the V2/V3 sheet text uses `--color-text-primary`. CoC7 fills the active tab pill and combat section
  headers with `--main-sheet-front-color` and `#fff` ink; HP/Sanity are fixed `#670b0b`/`#234337`; keeper-only
  chat blocks use a light paper image.
- Foundry sets `body.theme-*` from the **applications** scheme and `#interface.themed.theme-*` (plus sidebar
  tabs, compendia, camera views) from the separate **interface** scheme (client/game.mjs:1711–1760). Each
  application window carries its own `.themed.theme-*`.
- CoC7 sets `--input-background-color/-border-color/-text-color` **on** `input`, `select`, `textarea`
  (`body.theme-* input {…}`), so a value inherited from an ancestor never reaches the control.
- The mock-ups used CoC7's V2 sheet. The Invictus sheet now extends **V3** (`.application.coc7-sheet.investigator`,
  also carries `investigator-v2`). V3 has its own art and selectors: `h2.tab-heading`, `h4.section-heading`,
  `.characteristic-name`, `.char-box-values`, `input.detail-value`/`.characteristic-score`/`.attribute-value`,
  `.secondary-attribute.attr-{hp,mp,luck,sanity} .attribute-name`, `.derived-attribute-name/-value`,
  `.skill-value`, `.skill-calc`, `li.weapon-row`, `.adjustment-value.{occupation,experience,development}-points`,
  `.sheet-main`, `.item-image` tiles, `header.window-header` (audited live 2026-12-05).
- Today's `invictus.css` (inside Foundry's `modules` layer like every module file) only loads while the module is active, and it reads `--inv-*`
  variables. The themes remap those variables, so its sidebar/chat rules follow the theme with no edits.
- Client-scope settings can be read in `init` right after `game.settings.register`.

## Design

### A. `scripts/theme.js` (new)
```
export const THEMES = ["default", "imperial", "scriptorium", "legion", "mosaic", "tenebrae"];
export function themeClasses(theme, style) {        // pure: unit-checkable
  if (!THEMES.includes(theme) || theme === "default") return [];
  return ["inv-themed", `inv-theme-${theme}`, ...(style === "skin" ? ["inv-skin"] : [])];
}
export function applyTheme() {                        // reads both settings, swaps body classes
  const b = document.body;
  b.classList.remove("inv-themed", "inv-skin", ...THEMES.map(t => `inv-theme-${t}`));
  b.classList.add(...themeClasses(game.settings.get(MODULE_ID, "theme"), game.settings.get(MODULE_ID, "themeStyle")));
}
```
An unknown stored value (e.g. a theme removed later) yields Default, not an error.

### B. Settings (`scripts/settings.js`)
- `theme`: `scope: "client"`, `config: true`, `type: String`, `choices` from `THEMES` with localized labels,
  `default: "default"`, `onChange: applyTheme`.
- `themeStyle`: `scope: "client"`, `config: true`, `type: String`, `choices: {colours, skin}`,
  `default: "colours"`, `onChange: applyTheme`.
- `main.js` `init`: call `applyTheme()` right after `registerSettings()`. CSS loads before module scripts, so a
  reload may flash Default for a moment; accepted (no pre-paint bootstrap), checked in verification.
- Lang keys: `INVICTUS.Settings.Theme.{Name,Hint}`, `INVICTUS.Settings.ThemeStyle.{Name,Hint}`,
  `INVICTUS.Theme.{Default,Imperial,Scriptorium,Legion,Mosaic,Tenebrae}`, `INVICTUS.ThemeStyle.{Colours,Skin}`.
  Hints say: per player; Full skin changes fonts, sidebar and chat cards.

### C. Stylesheets
- `styles/themes.css`: the approved `themes.css` without the `@layer` wrapper and without `@import`; paths fixed
  (`../assets/ui/laurel.svg`). Changes against the mock-up:
  - **Mode source.** Palettes key on the nearest scheme carrier, not on `body`: sheets on their own
    `.application.coc7-sheet.theme-*`; sidebar and chat on `#interface.theme-*` (chat log, chat popout,
    notifications inherit from it). The light `.chat-log.theme-light` inside a dark interface takes the dark
    palette, so chat follows the interface setting.
    CoC7 also sets its variables **on** `.chat-log.themed.theme-*`, so inheritance is not enough: the palette
    and the remap are declared on the chat log itself, with the selector taken from the interface carrier
    (`body.inv-theme-X #interface.theme-dark .chat-log.themed`, and the same for light).
  - **Popouts** are children of `body`, not of `#interface`. The sidebar chat popout
    (`.application.sidebar-popout` with the chat tab) carries the interface scheme as its own `.theme-*`: palette
    and remap are declared on it and on its `.chat-log`. Single chat-card popouts (`.chat-popout`) are always
    `theme-light` in Foundry; they get the theme's light palette, declared on them directly.
  - **Narrow remap.** CoC7 and `--inv-*` variables are remapped only inside `.application.coc7-sheet`,
    `#interface` and chat popouts, not on `body` or every `.themed`, so settings and other modules' windows are
    untouched.
  - **Controls.** `--input-*` is set on `:is(input, select, textarea)` inside those scopes.
  - **V3 port.** The approved roles (ground, panel, text, muted, accent, label, rule, nav-on, head, HP/San, roll
    states) are applied to the V3 selectors listed above; V2 rules stay for players who pick the V2 sheet. V3's
    own ornament images stay; only colours and (Full skin) fonts change. Signature moves target V3's
    `h2.tab-heading`/`h4.section-heading` as well as V2's `h3`.
  - Every selector in every list starts with `body.inv-` (check in E).
- `styles/fonts.css`: the `@font-face` rules ("Inv <Family>" aliases), `font-display: swap`, paths
  `../assets/fonts/<family>/<file>.woff2`. Browsers fetch a face only when a rendered element uses it, so
  Colours-only and Default download no theme fonts.
- `module.json` `styles`: `["styles/invictus.css", "styles/fonts.css", "styles/themes.css"]` (themes last).
- `assets/ui/laurel.svg`: authored by us (stem + leaves), no third-party art.

### D. Fonts (OFL 1.1 only, bundled, no CDN)
Families and weights used: Cinzel 600; EB Garamond 400, 600; IM Fell English 400; Alegreya 400, 700;
Marcellus 400; Marcellus SC 400; Source Sans 3 400, 600; Alegreya Sans 400, 700; Cormorant Garamond 600;
Spectral 400, 600. Latin and latin-ext subsets (IM Fell: latin only).
- Source: the `@fontsource/<family>` npm packages (all `OFL-1.1`, checked with `npm view`), fetched with
  `npm pack` in the scratchpad. Ship each woff2 unmodified, plus that package's `LICENSE`/OFL text as
  `assets/fonts/<family>/OFL.txt`.
- `assets/fonts/FONTS.md`: table of file, package@version, copyright, Reserved Font Name, SHA-256 (as SR2E).
- The sample files came from `impeccable font-fetch`; they are replaced by the fontsource files so provenance is
  one documented source.

### E. Checks
- `scripts/theme.js` self-check in QA (console): `themeClasses` for default / unknown / colours / skin.
- Scope check (console snippet in QA-PLAN, uses the browser's own CSS parser): for every rule of the loaded
  `themes.css` (`document.styleSheets` → `cssRules`, including nested), split `selectorText` on top-level commas
  and require each part to start with `body.inv-`; `@font-face` only in `fonts.css`; no `@layer`, `@import` or
  `http` in either file (grep).
- Contrast: rerun the sample script over the shipped palette (all text pairs ≥ 4.5:1).

### F. Out of scope
Dice So Nice themes, new art, scoping or restyling today's `invictus.css` (Default must stay as it is), Britannia
module, a theme picker UI beyond the settings.

## Verification (live, `invictus-test`)
0. Before the change: screenshot Default with the **V3 Invictus sheet**, item sheet, roll cards and sidebar in
   all four scheme pairs (applications × interface light/dark). This is the Default baseline.
1. Default after the change: same four screenshots, pixel-compare with the baseline (`magick compare`).
2. Each theme × style with applications/interface = dark/dark and light/light (20 combinations), plus each
   theme in the two mixed pairs (10), with computed colours read on the sidebar `.chat-log`, a sidebar chat
   popout and a chat-card popout: V3 sheet (Skills, Combat, Development, Invictus tabs), V2 sheet once per
   theme, an item sheet, roll cards (success, fumble), the sidebar. Screenshot each.
2a. Computed styles on V3 controls (name input, a characteristic score, HP value, a skill value) per theme and
   mode: colour pairs ≥ 4.5:1 measured from the computed values.
3. Change Theme and Theme Style in Configure Settings: body classes change at once, no reload; another
   player's client keeps its own theme.
4. Keyboard focus ring visible on sheet inputs, tabs, chat buttons in every theme.
5. Network: Default and Colours-only load no theme font; Full skin loads only its theme's faces; no request
   leaves localhost.
6. Console clean; no invalid setting warnings; stored unknown theme falls back to Default.
7. Scope check and contrast script pass.
