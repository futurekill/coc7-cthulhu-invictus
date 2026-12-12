# QA Plan — coc7-cthulhu-invictus

Manual test plan for the local Foundry. Run it before every release and after any change to scripts,
templates or pack sources. Update it when a feature changes.

Last full run: 2026-12-05 — Foundry 13.351, CoC7 9.2. Results under "Known failures".

## Setup (once)

1. Symlinks in `~/Library/Application Support/FoundryVTT/Data/modules/`:
   `coc7-cthulhu-invictus` and `coc7-britannia-beyond` → the repos in `~/Code/foundryvtt/invictus/`.
2. CoC7 system in `Data/systems/CoC7` (from the CoC7 GitHub release `system.zip`).
3. Test world `Data/worlds/invictus-test` (system CoC7). The `foundry-invictus` launch config starts
   it directly with `--world=invictus-test`. Join as **Gamemaster** (no password). Local test data only.
4. Do not run this Foundry and the Shadowrun Foundry at the same time (shared data folder).

## Before each run

1. Close Foundry (LevelDB locks).
2. Compile packs: `npx fvtt package pack <pack> --type Module --id <module-id> --in packs/<pack>/_source --out packs`
   for each pack (or `node compile-packs.mjs`). Expect zero errors.
3. Start `foundry-invictus`, join as Gamemaster, check that both modules are enabled.

## Smoke checks

| # | Check | Pass when |
|---|-------|-----------|
| S1 | Load the world | Console has no errors from `coc7-cthulhu-invictus`/`coc7-britannia-beyond`. Log shows `Module ready` and `CoC7 system detected`. |
| S2 | Pack integrity (console snippet below) | Every pack loads; `invalid` is 0; counts match the README. |
| S2b | Pack data on CoC7 (snippet below; set CoC7's World Era to Invictus first) | `changed` is 0: CoC7 keeps every `system` value of every source unchanged. A tome shows Sanity loss, study weeks, Mythos gains and linked spells; Lantern shows "5 sestertii"; Gladiator has EDU ×2 plus STR or DEX ×2 and its occupation skills. |
| S2c | CoC ID resolution (World Era: Invictus) | `game.CoC7.cocid.fromCoCIDBest({cocid:"i.skill.ride"})` returns the Invictus Ride; each tome `itemKeys` entry returns one Invictus spell. With World Era "1920s", `i.skill.ride` returns CoC7's Ride. |
| S2d | Keys used by occupations, the setup and weapons (snippet below, World Era: Invictus) | `unresolved` is empty: every key returns exactly one document. `i.skill.credit-rating` returns Status / Infamy; `i.skill.dodge`, `i.skill.throw`, `i.skill.library-use` return the Invictus copies (bases DEX/2, 10, 5). |
| S2e | Weapons on an actor | Add all 33 weapons of the Weapons pack to a new character: each links to a skill (Throw, Ranged Weapons (…), Fighting (…); "Shield, Medium" → Fighting (Shield, Medium)). Bow ranges 60 / 120 / 240 yds. Target a token and attack with the Bow: a hit offers Roll damage (1D8 + half DB) and ammo goes 1 → 0. The Net hits for 0 damage without errors. The Rock card shows "Shots: 0/2". |
| S2f | Tome reading (new character, World Era: Invictus) | Add The Book of Thoth, Animus of Grattidia and The First Scroll of Arax; run each one's initial reading. Cthulhu Mythos +1, +3, +3; Occult +5; Art/Craft (Potions) +5; Dream Lore +10 (CoC7 adds a missing skill). The Book of Thoth lists 5 spells. |
| S2g | Reference spells and prices | Elder Sign opens with "Reference only", Casting Time and Other costs "See source", alternative name "Create Sign of Ancient Hyperborea (Elder Sign)". Barber shows "1–4 sestertii per visit". Journal "Rules Reference" has two pages. |
| S2h | CoC7 update prompt | In a world that last ran an older version, CoC7's *Update required* prompt does not list this module. Before a release, remove `flags.coc7Model` locally, accept the update, and compare the packs before and after: nothing changes. |
| S3 | Open every compendium window | All open with entries and icons; no 404s in the network log. |
| S4 | Create a character, open the sheet | Sheet is "Cthulhu Invictus Investigator" (`InvictusCharacterSheet`, parent `CoC7ModelsActorCharacterSheetV3`). All CoC7 tabs (Skills, Combat, Gear & Cash, Backstory, Effects, Keeper) work. The Invictus helmet ribbon is at the top of the tab bar. |
| S5 | Invictus tab | Roman name, Status, Infamy, Religion render. Status `150`→100, `-5`→0, `12.6`→13; social class and wealth follow. Values survive close/reopen and a page reload. Editing a CoC7 field while on the Invictus tab keeps the Invictus tab open. |
| S5a | Write paths together (Faith & Luck on) | Set Faith max 5 / current 5 → `/faith spend 1 <actor>` → edit a CoC7 field: max 5, current 4, other Invictus fields unchanged. Seed `oldKey` in the flag, then edit Status: `oldKey` gone; seed again, `/faith spend`: gone. |
| S5b | Sheet choice | Switch the actor to plain CoC7 V3: no Invictus tab, no errors; back: works. A world with a saved default of V3 opens V3. |
| S5c | Settings | Toggle Faith & Luck and the currency unit with a sheet open: the tab updates at once. |
| S6a | Character wizard (Actors tab → Investigator Creation Wizard) | Keeper page says 1 setup; the setup list offers "Cthulhu Invictus". Archer: 8 skills incl. Ranged Weapons (Bow), range 1–40. Gaesatae: 7 skills. Auxiliary: "2 of" 14 weapon skills incl. Fighting (Shield, Large) and Ranged Weapons (Sling). Banker: 7 skills incl. Status / Infamy (no "Credit Rating" skill) and 1 free choice that offers Insight. Finish a Banker: `actor.creditRatingSkill` is Status / Infamy; CoC7's Gear & Cash shows 20 / 200 / 25 sestertii at Status 20 and the Invictus tab the same; Status is read-only on the tab. |
| S6b | Status from the skill | On that actor set Status / Infamy to 60, then 5: CoC7 shows 600 / 30,000 / 700 and 0 / 0 / 2, the tab Upper Middle Class and Vagabond ("1D6 sestertii"). An actor without the skill shows a Status field; editing it saves to the flag. |
| S6 | Drag items to the character | One occupation, one skill, one weapon, one armor, one tome: each lands with correct type and data. |
| S7 | Drag a bestiary creature to a scene | Token appears with art; sheet opens. Basilisk: HP 6, MP 26, DB −2, Build −2, MOV 9 and Fly 25; locked sheet shows Sharp Talons with Fighting (Sharp Talons) (35%); a hit offers "Roll damage: 1D3-2". Every creature weapon has a skill (snippet S7). |
| S8 | Rollable tables | Each of the 5 tables rolls a result to chat. |

```js
// S2 — paste in the browser console as GM
const out = {};
for (const p of game.packs.filter(p => p.metadata.packageName.startsWith('coc7-'))) {
  const docs = await p.getDocuments();
  out[p.collection] = { type: p.documentName, loaded: docs.length, invalid: p.invalidDocumentIds?.size ?? 0 };
}
out;
```

```js
// S7 — every creature weapon resolves its skill (CoC7 links by embedded item id)
const bad = [];
for (const a of await game.packs.get('coc7-cthulhu-invictus.bestiary').getDocuments())
  for (const w of a.items.filter(i => i.type === 'weapon')) if (!a.items.get(w.system.skill.main.id)) bad.push(`${a.name}: ${w.name}`);
bad;
```

```js
// S2d — every CoC ID used by occupations, the setup and weapons resolves to one document (World Era: Invictus)
const keys = new Set();
for (const name of ['occupations', 'skills', 'weapons']) for (const d of await game.packs.get(`coc7-cthulhu-invictus.${name}`).getDocuments()) {
  if (d.type === 'weapon') keys.add(d.system.skill.main.name);
  else if (d.type !== 'skill') { d.system.itemKeys.forEach(k => keys.add(k)); (d.system.groups ?? []).forEach(g => g.itemKeys.forEach(k => keys.add(k))); }
}
const unresolved = [];
for (const k of keys) if ((await game.CoC7.cocid.fromCoCIDBest({ cocid: k })).length !== 1) unresolved.push(k);
({ keys: keys.size, unresolved });
```

```js
// S2b — CoC7 drops or changes source values it has no schema for (every leaf, empty lists included). Needs the pack sources served to the browser, e.g. a
// temporary JSON dump {pack: [source docs]} at /invictus-qa/packsrc.json; delete it afterwards.
const src = await (await fetch('/invictus-qa/packsrc.json')).json();
const leaves = (o, p = '') => (o && typeof o === 'object' && !Array.isArray(o) && Object.keys(o).length)
  ? Object.entries(o).flatMap(([k, v]) => leaves(v, p ? `${p}.${k}` : k)) : [[p, o]];
const changed = [];
for (const docs of Object.values(src)) for (const d of docs) {
  const cls = { items: CONFIG.Item.documentClass, actors: CONFIG.Actor.documentClass }[d._key.split('!')[1]];
  if (!cls) continue;
  const o = new cls(foundry.utils.deepClone(d)).toObject();
  for (const [p, v] of leaves(d.system ?? {})) {
    const got = foundry.utils.getProperty(o.system, p);
    if (JSON.stringify(got) !== JSON.stringify(v)) changed.push(`${d.name} ${p}: ${JSON.stringify(v)} -> ${JSON.stringify(got)}`);
  }
}
({ changed: changed.length, changed });
```

## Interface themes (docs/PLAN-themes.md)

Settings → Configure Settings → Cthulhu Invictus → Interface Theme / Theme Style (per player). Scheme pairs are
Core → User Interface → Applications / Interface (light or dark each).

| # | Check | Pass when |
|---|-------|-----------|
| T1 | Default theme, both styles, all four scheme pairs | The sheet, item sheet and sidebar look as before the change (computed styles unchanged; the body has no `inv-` class). |
| T2 | Each theme × style × scheme pair | V3 sheet (Skills, Combat, Development, Invictus tabs), V2 sheet once per theme, item sheet, roll cards (success, fumble), sidebar, a sidebar chat popout and a chat-card popout read cleanly. |
| T3 | Contrast (console, transitions off: `*{transition:none!important}` — a hidden tab does not run them) | Text colour vs background ≥ 4.5:1 on V3 inputs, characteristic/attribute names, skill rows, headings, chat sender, metadata, totals and card buttons. |
| T4 | Change Theme / Theme Style | Body classes change at once, no reload. Another player's screen keeps its own theme. |
| T5 | Keyboard | Tab through sheet inputs, tabs and chat buttons: a 2 px ring in the theme's focus colour. |
| T6 | Network | Default and Colours only fetch no `assets/fonts/` file; Full skin fetches only its theme's faces; no module request leaves the Foundry host. |
| T7 | Scope check (snippet below) | `bad` is empty. |
| T2b | No clipped values (snippet below, transitions off) | On the V3, V2 and creature sheets, for every theme × style × light/dark: `clipped` is empty (two-digit characteristics and "1D10" Sanity loss fit). |
| T8 | Dice So Nice active (verified 5.3.4) | 3D Dice Settings lists 5 sets under "Cthulhu Invictus". In the preview each set shows its texture (marble veins, tiles, wax), font and readable numbers. A player with theme Legion and no dice choice rolls Legion dice. Without Dice So Nice: no errors. T6 exception: with Dice So Nice active, the five dice fonts load at start. |
| T9 | Art migration | In a world from 0.4.0 with a compendium weapon on an actor, a chat card showing it, and a bestiary token on a scene: after the update the GM's load sets `artVersion` 1; the item, card and token show the new art; reload: no 404s. |

```js
// T2b — inputs whose text is wider than the box, in every open sheet
const clipped = [...foundry.applications.instances.values()].filter(a => a.element?.classList.contains('coc7-sheet'))
  .flatMap(a => [...a.element.querySelectorAll('input:not([type=checkbox]):not([type=radio])')]
    .filter(i => i.offsetParent && i.value && i.scrollWidth > i.clientWidth + 1)
    .map(i => `${a.title}: ${i.name} "${i.value}" ${i.clientWidth}/${i.scrollWidth}`));
clipped;
```

```js
// T7 — every selector in themes.css starts with body.inv- (uses the browser's own CSS parser)
const sheet = [...document.styleSheets].flatMap(s => { try { return [...s.cssRules]; } catch { return []; } })
  .find(r => r.href?.includes('coc7-cthulhu-invictus/styles/themes.css'))?.styleSheet // Foundry 13: @import
  ?? [...document.styleSheets].find(s => s.href?.includes('coc7-cthulhu-invictus/styles/themes.css'));
const split = sel => { const out = []; let d = 0, cur = '';
  for (const ch of sel) { if ('(['.includes(ch)) d++; if (')]'.includes(ch)) d--;
    if (ch === ',' && !d) { out.push(cur.trim()); cur = ''; } else cur += ch; }
  out.push(cur.trim()); return out; };
const bad = []; const walk = rules => { for (const r of rules) {
  if (r.selectorText) split(r.selectorText).filter(p => !p.startsWith('body.inv-')).forEach(p => bad.push(p));
  else if (r.cssRules) walk(r.cssRules); else bad.push(r.cssText.slice(0, 60)); } };
walk(sheet.cssRules); bad;
```

## Optional rules (Settings → Configure Settings → Cthulhu Invictus)

Test each rule on, then off. When off, its UI and commands must do nothing.

| # | Rule | Steps | Pass when |
|---|------|-------|-----------|
| R1 | Infection | Give a character a Major Wound. | An infection check follows; the stage shows as an Active Effect; treatment works through the API. |
| R2 | Ill Omens | Type `/omen` in chat. | Science (Augury) roll; Favorable/Neutral/Unfavorable to chat; matching Active Effect. |
| R3 | Faith & Luck | Set Religion and Faith on the sheet. Type `/faith spend 1`, then `/faith recover`. | Faith fields show only with the rule on; points change; chat messages post. |
| R4 | Augury | Type `/augury`. | Dialog offers the augury types; Ex Infernis is GM-only; result posts to chat. |
| R5 | Currency unit | Change `currencyUnit`. | The Invictus tab shows the new label. |

## Britannia & Beyond

| # | Check | Pass when |
|---|-------|-----------|
| B1 | Open the 5 packs | All entries load, no 404s. |
| B2 | Import an adventure (The Long Dark, A Mortal Harvest) | The import creates its actors, items, journals and tables in the world. |

## Known failures (2026-12-05, Foundry 13.351 + CoC7 9.2)

- B1 and B2 pass with Britannia & Beyond 1.1.0 (2026-12-11).
- S2, S2b, S2h pass (2026-12-11, spell costs): 394 documents, 0 invalid; 379 built, 0 values changed; CoC7's update
  changed nothing; Animate Mummy shows "See source" and casts from an actor with no points taken.
- **Vagabond starting coinage** (Status 0–9) is "1D6 sestertii". CoC7's money rows take fixed values only, so
  CoC7's Cash shows 0; the player rolls once and notes the result (setup description, Invictus tab).
- **Wizard limits (CoC7):** the age field allows 15–89 (the book: 13–70, with its own age table p. 15); the
  Language (Own) list offers CoC7's modern languages (type the name, e.g. Latin, instead); the occupation list
  also shows CoC7's own example "Street Vendor"; the wizard labels the Status range "Credit Rating".
- Skills already on an actor keep their old base (compendium changes apply when a skill is added).
- **Reference spells:** 57 tome spells have no rules in the Invictus guide. Their items are "Reference only";
  the Keeper takes the rules from the Keeper Rulebook or the Grand Grimoire.
- **Creature weapon skill list (CoC7 9.2):** on an unlocked creature sheet the weapon's Skill dropdown is empty
  (CoC7's template asks for `id`/`name`, its list gives `value`/`label`). The link itself works: the locked
  sheet shows the skill and attacks roll with it.
- **Lost Histories of Herodotus:** the +4 Occult on full study is in the Keeper notes; CoC7 applies only the
  initial-reading gain.
- Worlds updated to CoC7 9.2 before this change keep actor copies of the old skills; CoC7's CoC ID batch
  dialog lists them once. Pick the matching ID (e.g. "Other Kingdoms" → `i.skill.other-kingdoms-any`).
- S2, S2b, S2d, S2e, S6a, S6b pass (2026-12-06, pack content): 9 packs, 332 documents, 0 invalid, 0 values
  changed; 67 keys resolve; 29 of 29 weapons link; wizard cases and money values as listed.
  Ranged attacks (2026-12-06, after review): Bow hit 95 → "takes 4 points of damage" (1d8 − 1); Net 0 damage,
  no errors; Rock "Shots: 0/2".
- S2, S2e (shield), S2f, S2g, S7 (Basilisk) pass (2026-12-06, pack content 3): 9 packs, 394 documents,
  0 invalid; Thoth/Animus/Arax gains as listed; Basilisk hit (hard success) → "1d3 − 2", armour absorbs it.
- S2b, S2c pass (2026-12-06, pack data): 266 documents built, 0 values changed, 266 expected values match in
  sources and compiled packs, 0 invalid documents; CoC7's world update ran to the end with no prompt for pack
  items.
- Not yet run: S6–S8, R1–R2, R4. Observer (non-owner player) view not run live: no player user in the test world.
- S1–S5c pass (2026-12-05, after the sheet fix).
- T1–T7 pass (2026-12-06, themes): Default unchanged in all four scheme pairs; 1920 text samples ≥ 4.5:1;
  153 selectors scoped. Known limit: CoC7's V3 characteristic fields clip two-digit values at narrow widths in
  every theme, Default included (CoC7 layout).
