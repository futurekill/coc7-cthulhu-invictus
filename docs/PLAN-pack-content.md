# Plan: Phase 2 — pack content from the 7th Edition Guide to Cthulhu Invictus — revision 8 (after Codex rounds 1–8)

Follows `PLAN-pack-schema.md` (Phase 1, CoC7 9.2 fields). Source: *The 7th Edition Guide to Cthulhu Invictus*
(`7thEdGuide_DigitalFinal.pdf`); page numbers below are **book** pages (PDF page = book page + 2). Every value
was read from a 150 dpi render, not the text layer. Extracted occupation data:
`scratchpad/book/occ.txt` (57 rows: name, page, skill points, status, infamy, contacts, skills, note).

## Problems
1. All 57 occupations have no skills (`itemKeys`/`groups`/`personal` empty): CoC7's character creation offers
   none.
2. Skills that Invictus uses are missing from the packs: Insight; Ranged Weapons (Bow, Crossbow, Net, Sling);
   Shield (per type); Fighting (Staff, Siege Bow, Siege Launchers); the Art/Craft and Science specializations
   the occupations name. Natural World has the core base (10%), not Invictus' 15%.
3. Read/Write Language was turned into "Read/Write Language (Any)" in Phase 1. The book (p. 47) says it is one
   skill: "the ability to read in all languages one speaks".
4. Weapon values differ from the book tables (pp. 54–55), e.g. Axe (dolabra) 1D8+1+DB vs 1D6+DB, Crossbow
   1D10+2 / 50 yds / 1/3 per round vs 1D4+1 / 40 yds / 1. The thrown-weapon rows of p. 55 (Javelin, Pilum,
   Knife, Ax, Rock, Spear) and the ammunition rows have no items.
5. Bodyguard/Lictor and Centurion/Legionary have status 0–0 (the book gives one range per role).
6. Occupation notes (stat changes, starting spells) are only in `flags.coc7-cthulhu-invictus.specialNotes`, not
   visible on the sheet.

## Decisions (user, 2026-12-06)
- Bow, crossbow, sling, net use **Ranged Weapons** (pp. 43, 47 and the occupations), not "Fighting: Bow" (p. 53).
- Shields: **one skill per shield type** (p. 52 table), built as CoC7 fighting skills.
- Read/Write Language base **10%** (p. 47 text), one skill (table p. 43 says 01).
- Background-dependent bases use the **city** value: Empire 25%, Natural World 15%; the description gives the
  others. Other Kingdoms base 01% (10% / 25% for natives, in the description).

## Design
All new items: CoC ID `i.skill.<kebab>`, `eras: {invictus: true}`, `priority: 1` (Phase 1 rule), `lang: "en"`,
book page in the description. Specializations follow CoC7's `Specialization (Name)` form (`skillName` = name,
`specialization`, `properties.special: true`).

### A. Skills pack (new or changed)
| Skill | Base | Notes |
|---|---|---|
| Insight | 05 | p. 44–45. Opposes Charm, Fast Talk, Intimidate, Persuade, Oratory/Rhetoric. |
| Natural World | 15 | Invictus-era copy of CoC7's `i.skill.natural-world` (p. 45; 30% rural), see below. |
| Read/Write Language | 10 | Back to a plain skill, ID `i.skill.read-write-language` (Phase 1 ID `…-any` is dropped). |
| Ranged Weapons (Bow / Crossbow / Net / Sling) | 10 / 20 / 05 / 15 | p. 47. `properties.special`, `ranged`; no generic skill ("cannot be purchased"). |
| Fighting (Shield, Improvised / Small / Medium / Large) | 10 / 15 / 15 / 15 | p. 52 (the book calls the skill "Fighting (Shield)"; one per type). `properties.special`, `fighting` (attack and fight back). |
| Fighting (Staff) | 25 | p. 53. |
| Fighting (Siege Bow), Fighting (Siege Launchers) | 00 | p. 53; Centurion/Legionary note (Keeper permission). |
| Art/Craft (Instrument, Leatherworking, Masseuse, Poetry, Potions, Smelting, Storytelling, Writing) | 05 | p. 44 (Art and Craft 05%); named by occupations. Forgery is CoC7's. |
| Science (Architecture, Geography, Metallurgy, Philosophy/Religion) | 01 | pp. 47–48. Engineering and Mathematics are CoC7's (base 01). |
| Status / Infamy | 00 | CoC ID changes from `i.skill.status-infamy` to **`i.skill.credit-rating`** (Invictus era, priority 1). Book p. 48: "This is the *Cthulhu Invictus* equivalent of Credit Rating." CoC7 adds the occupation's credit-rating skill (`creditRating.max > 0`) by this ID and checks its range in the wizard and on the sheet, so it adds and checks Status / Infamy instead of CoC7's modern Credit Rating. |

**Invictus-era copies of CoC7 skills (found in the build).** CoC7 9.2's `en-skills` limits most core skills
to other eras (`cocidFlag.eras` lists standard, pulp, gaslight … but not invictus), so in an Invictus world
`fromCoCIDBest` finds nothing for them. Of the CoC7 skills this plan uses, only these resolve: Appraise, Art/Craft (Any), Charm, Cthulhu Mythos,
Empire, Fast Talk, Fighting (Axe/Brawl/Spear/Sword/Whip), First Aid, Intimidate, Language (Any/Own), Medicine,
Navigate, Occult, Science (Any), Spot Hidden, Track (all with bases equal to p. 43). So every other CoC7 skill
that the setup, an occupation or a weapon names gets an Invictus-era copy in our skills pack: same CoC ID, name,
properties, image and description as CoC7's, `eras: {invictus: true}`, priority 1, base from p. 43 and the book
page in the description: Accounting 10 (core 05), Animal Handling 10 (05), Art/Craft (Forgery) 05, Climb 20,
Dodge DEX/2 (`1/2*@DEX`), Jump 25 (20), Library Use 05 (20), Listen 25 (20), Natural World 15 (10), Persuade 15
(10), Science (Engineering) 01, Science (Mathematics) 01 (10; p. 48), Sleight of Hand 25 (10), Stealth 10 (20),
Swim 25 (20), Throw 10 (20). (Ride, Pilot Boat, Empire and the other module skills already have Invictus-era items.) Persuade and Insight note "Charm, Fast Talk, Intimidate and Persuade are opposed
by Insight, not Psychology" (p. 43). Status / Infamy also gets `noxpgain: true` like CoC7's Credit Rating (p. 48:
"Status does not advance as other skills do"). Copies apply when a skill is added (wizard, occupation, drag);
skills already on an actor keep their base. No migration: the CHANGELOG tells Keepers to re-add or edit those
skills (Codex r7). Check: every key the setup, occupations and weapons use resolves in the Invictus era.

Unchanged: Empire 25 (description gets 15%/0%), Other Kingdoms (Any) 01, Fighting Axe/Brawl/Spear/Sword (CoC7's
bases equal p. 53: 15/25/20/20).

### A2. Invictus setup (CoC7 `setup` item, new, in the skills pack)
CoC7's character wizard (`PAGE_SETUPS`) lists `i.setup.*` items of the world era and offers `setup.itemKeys`
as the skill list (personal-interest choices included). There is no Invictus setup, so new Invictus skills can
not be chosen as personal skills. Add "Cthulhu Invictus" (`i.setup.invictus`, eras invictus): `itemKeys` = the
p. 43 skill table (Accounting, Animal Handling, Appraise, Art/Craft (Any), Charm, Climb, Cthulhu Mythos,
Dodge, Drive/Teamster, Empire, Fast Talk, Fighting (Brawl), the p. 53 Fighting specializations except
siege, Fighting (Whip), First Aid, Insight, Intimidate, Jump, Language (Any), Language (Own), Library Use, Listen, Medicine,
Natural World, Navigate, Occult, Oratory/Rhetoric, Other Kingdoms (Any), Persuade, Pilot Boat, the four Ranged
Weapons, Read/Write Language, Repair/Devise, Ride, Science (Any), Sleight of Hand, the four Shields, Spot
Hidden, Status / Infamy, Stealth, Swim, Throw, Track); characteristics rolls as CoC7's default (Invictus
chapter 2 uses the standard 7th Edition rolls — checked during the build, else noted); `bioSections` as CoC7's
1920s example (7th Edition backstory headings).
`monetary` (book pp. 16–17, rendered): format `integerRight`, symbol "sestertii" (CoC7's `roman` format counts
in asses and its multiplier is in aurei, so book values would need fractions; integer format is exact). Rows
(min–max: cash / assets / spending; "S×n" = CoC7 type `multiplier` n, plain = type `value`):
0–9 Vagabond: cash 0 (see below) / 0 / 2; 10–30 Poor: S×1 / S×10 / 25; 31–50 Lower Middle Class: S×2 / S×30 / 70;
51–79 Upper Middle Class: S×10 / S×500 / 700; 80–99 Rich: S×100 / S×50,000 / 3,500; 100 Super Rich:
S×10,000 / S×50,000,000 / 1,000,000. CoC7 "spending" = the book's Daily Expenses.
- Status 0: the book defines 01–100 only. Status 0 uses the lowest book row (Vagabond); no invented tier.
- Vagabond starting coinage is "1D6 sestertii". CoC7 monetary rows take fixed values only. The row's cash is
  0 and the setup description and the Invictus tab say "Starting coinage 1D6 sestertii: roll once at
  creation" and the player notes the result in CoC7's Assets details text. Known limit, listed in QA-PLAN.

### A3. Status tiers in the module (`scripts/data/StatusModel.js`, sheet template, `lang/en.json`)
`STATUS_TIERS` does not match the book (it has 0 / 1–19 / 20–39 / 40–59 / 60–79 / 80–99 / 100 and other
coin, expense and asset values). Replace it with the six book rows above (0–9 Vagabond … 100 Super Rich),
with the book's social class text (p. 16–17: "Slave, destitute freedman or unfortunate plebeian"; "Plebeian,
Freedman"; "Plebeian, Freedman"; "Equestrian"; "Patrician, Senatorial"; "Imperial Domus"), starting coinage
multiplier (Vagabond: the text "1D6"), daily expenses and assets multiplier. `deriveWealth` returns the text
"1D6" as starting coin for Vagabond. Tier label keys renamed to `INVICTUS.Status.Tier.{Vagabond,Poor,
LowerMiddle,UpperMiddle,Rich,SuperRich}`; the sheet's reference table rows and ranges follow. The
`invictusFormatCoin` helper prints a text amount as "1D6 sestertii" (today it prints "—" for a non-number).

**One Status value.** Today the Invictus tab reads its own flag `invictus.status`, while CoC7's cash/assets
read the credit-rating skill (after B, the Status / Infamy skill). Book p. 48: Status / Infamy is a skill,
"the Cthulhu Invictus equivalent of Credit Rating". So the skill is the authority: the Invictus tab shows
`actor.creditRatingSkill`'s value when the actor has that skill, read-only, with the hint "Edit on the
Skills tab" (no input, so no form submit can write a stale value; the `==invictus` flag replace is
unchanged); the flag `status` is used only for actors without the skill (fallback, no migration, no data
dropped). `deriveWealth` gets that one value. The tab's Infamy checkbox stays a flag. Check: unit
test of `deriveWealth` at every boundary (0, 9, 10, 30, 31, 50, 51, 79, 80, 99, 100) and a wizard-made
investigator whose CoC7 cash/assets/spending equal the Invictus tab values; Status on the tab
is read-only and the Skills tab edit changes both; an actor without the skill keeps using the flag (QA S5/S5a rerun).

### B. Occupations (all 57, from `occ.txt`)
- Fixed skills → `itemKeys`; "X or Y" → a group `{options: 1, itemKeys: [X, Y]}`; "plus N skills of player's
  choice" → `personal: N`; "plus N weapon skill(s)" → group `{options: N, itemKeys: WEAPONS − the occupation's fixed
  skills}` with WEAPONS = Fighting (Axe, Brawl, Spear, Staff, Sword, Whip), Ranged Weapons (Bow, Crossbow,
  Net, Sling), Shield (Improvised, Small, Medium, Large) — the weapon skills of pp. 47, 52, 53 plus Whip, which
  occupations name. Siege skills are left out (Keeper permission, p. 28 note).
- Name mapping (book wording → skill): "Fighting (Brawling)", "(Knife)", "(Large Knife)" → Fighting (Brawl)
  (p. 53: Brawl covers knives and clubs); "(Short Sword)" → Fighting (Sword); "(Short Spear)", "(Long Spear)",
  "(Pilum)" → Fighting (Spear) (p. 53); "Whip", "Fighting (Whip)" → CoC7's Fighting (Whip); "Shield" →
  group of the four Shield skills, options 1; "Ranged Weapon(s) (Bow/Sling)" → Ranged Weapons (…); "Other
  Language" → CoC7 Language (Any) (book: Language (Other)); "Other Kingdom(s)", "Own Kingdom" → Other
  Kingdoms (Any) ("Own Kingdom" noted in the description); "Art/Craft" → CoC7 Art/Craft (Any); "Science",
  "Science (Any)" → CoC7 Science (Any); "Navigation" → Navigate; "Status" → Status / Infamy.
- Special cases, each with the book wording kept in the description:
  - Courier: group 1 of [Art/Craft (Forgery), Status / Infamy] ("Forgery if dishonest, Status if legitimate").
  - Priest/Priestess: group 1 of [Science (Augury), Science (Astrology)].
  - Hunter "Ranged Weapon (Bow or Spear or Net)": group 1 of [Ranged Weapons (Bow), Fighting (Spear),
    Ranged Weapons (Net)] (spear is not a Ranged Weapons specialization, p. 47).
  - Vigilis "Fighting (Axe or Pick)" → Fighting (Axe); "Fighting (Club or Whip)" → group 1 of [Fighting
    (Brawl), Fighting (Whip)]. Pick has no skill on p. 53; noted.
  - Miner "1 weapon skill chosen from: Maul, Hammer, Pick, Shovel" → group 1 of [Fighting (Axe), Fighting
    (Brawl)]; book text in the description.
  - Bodyguard/Lictor "+1 weapon skill (Axe if lictor)": weapon group; note in the description.
- Gaesatae lists Fighting (Long Spear) and Fighting (Short Spear); p. 53 makes both one skill, Fighting
  (Spear). The occupation gets it once (7 fixed skills); the description keeps the book's list. No extra
  skill is invented.
- Status: Bodyguard/Lictor 20–60, Centurion/Legionary 0–40 (`creditRating` holds one range); the description
  states the book's per-role ranges.
- Description: append a "Note:" paragraph from `specialNotes` (the book's note) if not shown yet.

### C. Weapons (pp. 54–55)
- Melee table p. 54 → `range.normal.damage`, `properties.addb` (true iff "+DB"), legacy `hands`, flags
  `length`, `parry`, price. Changed: Axe (dolabra), Cestus, Knife (large), Pilum (thrusted, 1D6 no DB), Spear
  long/short, Staff, Sword (khopesh), Sword (long; 2 hands), Trident.
- Ranged table p. 55: Bow 1D8 / 60 yds / 60; Bow, Eastern Recurve 1D8+1 / 70 / 120; Crossbow 1D4+1 / 40 / 1
  per round / 100; Net — / 5 / 60; Sling: two items, "Sling (stone)" 1D4 / 50 and "Sling (bullet)" 1D4+1 /
  60, 5 sestertii. Ranges: normal = book, long ×2, extreme ×4 (CoC7 7e bands, as the current data does). Skill:
  Ranged Weapons (…) by CoC ID in `skill.main.name`.
- Damage bonus on ranged weapons: core Keeper Rulebook p. 409 — half DB for thrown weapons, bows and slings,
  none for crossbows. So Bow, Recurve, Slings, thrown items: `ahdb: true`; Crossbow, Net: none.
- Ranged items follow CoC7's own weapon pack: `properties.rngd: true`, only `range.normal` set (CoC7 derives
  long ×2 and extreme ×4 for `rngd`), no `thrown` property.
- New thrown items (main skill `i.skill.throw`, as CoC7's "Spear, Thrown" and "Rock, Thrown"): Javelin 1D4+1 / 40 / 30; Pilum (thrown)
  1D8 / 25 / 45; Knife, small (thrown) 1D4 / 10 / 10; Spear, short (thrown) 1D6 / 25 / 40; Rock (thrown) 1D2 /
  20 / 2 per round. Book row "Ax (dolabra) 1D6/1D4, 5/10 yds": p. 53 describes the dolabra as "a dedicated
  throwing ax" variant of the axe, so two items: "Axe, thrown" 1D6 / 5 yds and "Dolabra (throwing axe)" 1D4 /
  10 yds, cost 80 (CoC7 uses normal-range damage at every range except shotguns). Book text in both
  descriptions.
- Weapon count after the change: 21 − 1 (Sling) + 2 (Sling stone/bullet) + 7 thrown = 29.
- Ammunition (p. 55) as equipment items: Arrows (x10) 10, Crossbow Bolts (x5) 10, Sling Bullets (x20) 5.
- `legacy.*` values that the book replaces are updated to the book value (legacy holds the current data CoC7
  has no field for, not history; git keeps history).

## Out of scope (next steps)
Armour, equipment prices, creatures, tomes and spells content check; the 64 tome spells without items;
removing CoC7 core skills that Invictus does not use (Psychology, Credit Rating, Firearms…) from character
creation.

## Checks
1. Script: every occupation has ≥ 1 itemKey; every itemKey and group key resolves to a skill in our pack or
   CoC7 9.2 `en-skills`; no group offers one of its occupation's fixed skills; the per-occupation lists equal a
   reviewed table (`expected-occ.json`, printed in the change). Book spot check: 10 occupations re-read from the
   page render against `expected-occ.json`.
2. Script: weapon values equal a table typed from pp. 54–55 (`book-weapons.json`); 29 weapons.
3. Live (Invictus era):
   - S2b changed 0; every occupation, setup and weapon key resolves with `fromCoCIDBest` to one document.
   - Wizard with the Invictus setup: Archer shows its 8 skills incl. Ranged Weapons (Bow) and Status / Infamy
     with range 01–40 (no "Credit Rating"); Banker offers a personal choice of Insight (a new skill not in its
     list); Gaesatae shows 7 skills; Auxiliary's weapon group offers Shield (Large) and Ranged Weapons (Sling)
     and picks 2.
   - Adding all 29 weapons to an actor links each skill. A thrown attack (Javelin) and a bow attack roll
     against the right skill; long range of Bow is 120 yds.
   - `actor.creditRatingSkill` is the Status / Infamy item; the Invictus sheet tab still works.
4. Docs: CHANGELOG, QA-PLAN (known failures updated), README pack counts.

## Built (2026-12-06)
- Script `phase2.py` (scratchpad, not shipped) wrote the sources from the Phase 1 sources and CoC7's skills.
  Packs: skills 52 (51 skills + setup), occupations 57, weapons 29, equipment 91 (3 ammunition items).
- Shield skills are named "Fighting (Shield, Small)" etc. (the book's "Fighting (Shield)"), so CoC7 lists them
  with the other fighting skills. Charm, Fast Talk and Intimidate keep CoC7's items; the "opposed by Insight"
  note is on Insight and Persuade.
- Weapon damage holds dice only (`addb`/`ahdb` add DB): CoC7 appends the damage bonus itself, and the old
  "+DB" text reached the dice roller.
- Live checks passed: see QA-PLAN S2d, S2e, S6a, S6b. Occupation spot check against the page renders: Bodyguard/
  Lictor, Caravanner, Cavalry, Centurion/Legionary, Physician, Prefect, Priest/Priestess, Publican, Resistance
  Leader, Sailor.
