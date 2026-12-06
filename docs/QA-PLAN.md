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
| S3 | Open every compendium window | All open with entries and icons; no 404s in the network log. |
| S4 | Create a character, open the sheet | Sheet is "Cthulhu Invictus Investigator" (`InvictusCharacterSheet`, parent `CoC7ModelsActorCharacterSheetV3`). All CoC7 tabs (Skills, Combat, Gear & Cash, Backstory, Effects, Keeper) work. The Invictus helmet ribbon is at the top of the tab bar. |
| S5 | Invictus tab | Roman name, Status, Infamy, Religion render. Status `150`→100, `-5`→0, `12.6`→13; social class and wealth follow. Values survive close/reopen and a page reload. Editing a CoC7 field while on the Invictus tab keeps the Invictus tab open. |
| S5a | Write paths together (Faith & Luck on) | Set Faith max 5 / current 5 → `/faith spend 1 <actor>` → edit a CoC7 field: max 5, current 4, other Invictus fields unchanged. Seed `oldKey` in the flag, then edit Status: `oldKey` gone; seed again, `/faith spend`: gone. |
| S5b | Sheet choice | Switch the actor to plain CoC7 V3: no Invictus tab, no errors; back: works. A world with a saved default of V3 opens V3. |
| S5c | Settings | Toggle Faith & Luck and the currency unit with a sheet open: the tab updates at once. |
| S6 | Drag items to the character | One occupation, one skill, one weapon, one armor, one tome: each lands with correct type and data. |
| S7 | Drag a bestiary creature to a scene | Token appears with art; sheet opens; attacks roll. |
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

- **S3/S7 fail (art).** Invictus creature tokens point to `assets/tokens/bestiary/default.webp`, which
  does not exist.
- **B1 fails (art).** 404s for `coc7-britannia-beyond/assets/icons/{bestiary,adventures}/default-*.webp`.
- **B2 fails.** Each adventure pack holds 18–21 *empty* Adventure documents (one per NPC/item), not one
  Adventure that contains them.
- Not yet run: S6–S8, R1–R2, R4. Observer (non-owner player) view not run live: no player user in the test world.
- S1–S5c pass (2026-12-05, after the sheet fix).
