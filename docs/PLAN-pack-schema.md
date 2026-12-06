# Plan: pack sources on the CoC7 9.2 data models — revision 3 (after Codex rounds 1–2)

Repo: `coc7-cthulhu-invictus/`. Target: Foundry 13.351 + CoC7 9.2. Sources: `packs/*/_source/*.json` (compiled
LevelDB packs are not tracked).

## Problem (found 2026-12-06 during the CoC7 9.2 world update)
1. CoC7's update stops at "Batch set System ID (CoC ID)": 13 Invictus skills have no `flags.CoC7.cocidFlag`.
2. CoC7 logs "Failed data migration for CoC7ModelsItemBookSystem: source.spells.filter is not a function" for
   all 21 tomes (`system.spells` is a text string).
3. A live check (each source document built with CoC7 9.2's document classes, `toObject()` compared with the
   source) shows that CoC7 **drops** these source fields on load — the data never reaches play:

| Type (count) | Dropped source fields |
|---|---|
| skill (11) | `value`, `properties.rpilobit`, `properties.combat` |
| spell (14) | `properties.mythosSpell` |
| book (21) | `sanpiLoss` (typo), `study` (number), `mythosGain.{initial,full}`, `properties.mythosTome`, `spells` |
| weapon (21) | `damage`, `usesPerRound` (number), `hands`, `wpnType`, `isEquipped`, `properties.melee`, `range.*.units`, `cost.*`, `description.chat` |
| armor (13) | `armor`, `armorType`, `localization`, `cost.*`, `isEquipped`, `description.{chat,special}` |
| item (88) | `cost.*`, `description.{chat,special}`, `properties.special` |
| occupation (57) | `occupationSkillPoints` (a string, e.g. "EDU x 2 + (DEX x 2 or POW x 2)"), `skills` ([] in all 57), `contacts.value`, `personalSkillPoints` |
| creature (30) | `description.value` (the creature text), `attribs.san.loss` ("1D3/1D20"), `special.value` |

CoC7 9.2 schemas (read from `systems/CoC7/system.js`): armor has only `description`; item has `quantity`,
`weight`; book has `sanityLoss`, `study.{necessary,units}`, `gains.cthulhuMythos.{initial,final}`,
`type.{mythos,occult,other}`, `itemKeys` (CoC IDs) and `itemDocuments`; occupation has
`occupationSkillPoints.<char>.{multiplier,selected,optional}`, `itemKeys`, `groups`; creature has
`special.sanLoss.{checkPassed,checkFailled}` and `biography.personalDescription.value`; weapon keeps damage in
`range.normal.damage` and uses `usesPerRound.{normal,max,burst}`. Book `migrateData` turns an old `spells`
**array** into `itemKeys`/`itemDocuments`; a string breaks it.

## Rule for values
This change moves values that are already in the sources into the fields CoC7 reads. It adds no new rules
numbers. Where a value would need the book (occupation skill lists), it is out of scope (Phase 2).

## Phase 1 design: one conversion, run once, results committed
A one-off Node script (kept in the scratchpad, not shipped) rewrites the source JSON; the diff is reviewed and
committed. General rules:

- **Nothing is lost.** A source value with no CoC7 9.2 field moves verbatim to
  `flags.coc7-cthulhu-invictus.legacy.<original path>` (e.g. `legacy.hands`, `legacy.isEquipped`,
  `legacy.wpnType`, `legacy.properties.special`, `legacy.properties.mythosSpell`). Only proven duplicates or
  empty defaults are removed: `damage` equal to `range.normal.damage`, `""`, `[]`, `0` for
  `personalSkillPoints`.
- **Era and CoC ID.** CoC7 9.2 has an `invictus` era (`ERAS.invictus`, "CoC7.EraInvictus"). Every Item in our
  packs (skill, spell, book, weapon, armor, item, occupation) gets `flags.CoC7.cocidFlag = {id, lang: "en",
  priority: 1, eras: {invictus: true}}`, ID `i.<type>.<kebab-case name>` unless a rule below says otherwise.
  Two items with the same generated ID fail the script. Actors (creatures) get none. Resolution
  (`CoCID.fromCoCIDRegexBest`) keeps documents whose eras are empty or include the world era and picks the
  highest priority per ID, so in an Invictus world our document beats CoC7's own `en-skills` entry (priority 0)
  for a shared ID such as `i.skill.ride`, and in other eras ours is not offered.
- **Price.** CoC7 item and weapon models have `price: TypedObjectField<era → string>`; the item sheet shows the
  price for each era enabled in `cocidFlag.eras`. Items and weapons get `system.price.invictus = "175 sestertii"`
  (value + unit from `cost`). Armour has no price field: its cost goes to `legacy.cost` and the description.

Per type:
- **skill**: CoC ID per the rule above. IDs: CoC7's own ID where the skill is a CoC7 skill (`Ride` →
  `i.skill.ride`, `Pilot Boat` → `i.skill.pilot-boat`); otherwise `i.skill.` + kebab-case of the name
  (`i.skill.empire`, `i.skill.status-infamy`, …). Names follow CoC7's `Specialization (Name)` rule
  (`guessNameParts`): `Science (Astrology)` and `Science (Augury)` become `skillName` "Astrology"/"Augury",
  `specialization` "Science", `properties.special: true`. The two placeholders follow CoC7's `-any` pattern
  (`Language (Any)` = `i.skill.language-any`, `special` + `requiresname`): `Other Kingdoms` → name "Other
  Kingdoms (Any)", `skillName` "Any", `specialization` "Other Kingdoms", `requiresname: true`, ID
  `i.skill.other-kingdoms-any`; `Read/Write Language` the same ("Read/Write Language (Any)",
  `i.skill.read-write-language-any`). Their placeholder hint text ("Specialization required …") moves to the
  description. `value`, `properties.rpilobit`, `properties.combat` → legacy.
- **spell**: CoC ID `i.spell.` + kebab-case name; `properties.mythosSpell` → legacy.
- **book**: `sanpiLoss` → `sanityLoss`; `study` n → `study = {necessary: n, units: "CoC7.weeks"}`;
  `mythosGain.initial/full` → `gains.cthulhuMythos.initial/final` (leading integer, e.g. "4 percentiles" → 4;
  the text → legacy); `properties.mythosTome` → `type.mythos`; `spells` text → `itemKeys` with the CoC IDs of
  the spells in our pack (exact name match, else match on the part before " ("). The full text → legacy, and
  the description already lists every spell ("Spells Contained").
- **weapon**: `damage` checked equal to `range.normal.damage` (else copied), then removed; every source `usesPerRound`
  (number or text, e.g. Crossbow "1/3") → `usesPerRound.normal = String(value)`, asserted after the build; `skill.main.name` "Fighting: Axe" → "Fighting (Axe)" with
  `skill.main.id` left `""`. CoC7 fills the id when the weapon is added to an actor (`getItemOrAdd`).
  **Built (2026-12-06):** where CoC7 has the skill (`i.skill.fighting-{axe,brawl,spear,sword}`) the name is
  that CoC ID, as CoC7's own weapons do: the name path of `getItemOrAdd` searches packs in a loop that keeps
  only the last pack's result, so names never resolve from compendia. Bow, Crossbow, Staff keep the name. Price → `system.price.invictus`; the rest → legacy.
- **armor**: `armor`, `armorType`, `localization`, `cost`, `isEquipped` → legacy (`legacy.armor` etc.);
  if the description does not show them, prepend one line "Armour: 1D8 (body). Cost: 75 sestertii.".
  `description.chat/special` non-empty → appended to `description.value`.
- **item**: price → `system.price.invictus`; `description.chat/special` non-empty → appended to
  `description.value`; `properties.special` → legacy.
- **occupation**: parse `occupationSkillPoints`: "EDU x 4" → edu 4 selected; "EDU x 2 + X x 2" → edu 2 and X 2
  selected; "EDU x 2 + (X x 2 or Y x 2)" → edu 2 selected, X and Y 2 selected and `optional: true`. The
  original text → legacy **and** a "Skill Points: …" line in the description, so qualifiers (Gladiator:
  "STR x 2 for Scutarii/Heavy or DEX x 2 for Parmularii/Light") stay visible. Gladiator is one named case:
  edu 2 selected, str 2 and dex 2 selected and `optional: true`. The parser fails loudly on any other text it
  does not know. `contacts.value` → "Suggested Contacts: …" line in the description (as CoC7 core
  occupations) and legacy. `skills` (`[]` in all 57) and `personalSkillPoints` (0) removed after an assert.
- **creature**: `description.value` → `biography.personalDescription.value`; `attribs.san.loss` "a/b" →
  `special.sanLoss.checkPassed = a`, `checkFailled = b` (field names as in CoC7 9.2); `special.value`: empty
  removed; non-empty (Werewolf and four others) appended to `biography.personalDescription.value` under a
  "Special" heading and kept in legacy; anything else → legacy.

## Phase 2 (separate approval): occupation skill lists
All 57 occupations have no skills, so CoC7's character creation cannot offer them. Filling `itemKeys`/`groups`
needs each occupation's skill list from the 7th Edition Guide to Cthulhu Invictus (render pages, cite them).

## Checks
1. **Offline value check** (Node, before/after): for every source file, every leaf value of the old JSON is
   found at its documented new path (native field, legacy flag or description text) or is in the removal list
   with its assert (duplicate/empty). Prints a table per type; must report 0 unaccounted values.
1b. **Expected native values**: the script writes `expected.json` (per document: each native path and value it
   set, and each book's exact expected spell ID set, empty sets included). The book sets are listed in the
   change for review.
2. **Drop report** (live console, QA-PLAN S2b, added in this change): build every source with CoC7 9.2's
   document classes; `toObject()` must keep every source key under `system` (0 dropped) and equal
   every value in `expected.json` (so a missed or defaulted mapping fails); each book's `itemKeys` equals its
   expected set exactly.
3. **References** (live, Invictus world era): for every book `itemKey`, `game.CoC7.cocid.fromCoCIDBest` returns
   exactly our spell from `coc7-cthulhu-invictus.tomes-and-spells`; for every skill ID, it returns our skill;
   for each weapon, dropping it on a test actor sets `skill.main.id` to an actor skill named as the source said.
4. **Era**: world era `invictus` — item sheet "prices" tab shows the price; world era `standard` — our skills
   are not offered by `fromCoCIDBest` and CoC7's `i.skill.ride` wins.
5. World update runs to "complete": no CoC ID batch dialog, no book migration warnings, no invalid documents.
6. Spot checks: a tome (Sanity loss, study weeks, Mythos gains, spells), Chainmail (armour line), Gladiator
   (formula and qualifier), a creature (text, SAN loss), Science (Augury) on the sheet as "Science (Augury)".
