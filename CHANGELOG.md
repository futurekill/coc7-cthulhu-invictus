# Changelog

All notable changes to the Cthulhu Invictus Foundry VTT module will be documented in this file.

## [Unreleased]

## [0.5.3] - 2026-12-12

### Fixed
- The 71 spells use CoC7 9's cost list. Their cost still reads "See source"; it now shows on the spell's Details tab
  without CoC7's data update.
- CoC7 no longer shows its *Update required* prompt for this module after each new version. The manifest declares the
  CoC7 9.0 data model (`flags.coc7Model`); CoC7's update changes nothing in the 394 compendium documents.
  Spells already copied to an actor or the Items tab do not change. If such a copy shows no cost, add it again from the
  compendium.

## [0.5.2] - 2026-12-06

### Fixed
- Character sheets: two-digit characteristics (STR, CON, …) were cut off ("55" showed as "5"). The module's general
  input padding and border also applied inside CoC7's tight stat boxes; inside CoC7 sheets those fields now use
  CoC7's own padding and border (colours unchanged). In Full skin themes the characteristic boxes and a creature's
  Sanity-loss fields also get a minimum width, so wider theme fonts no longer squeeze them. Checked on the V3, V2
  and creature sheets, every theme and style, light and dark.

## [0.5.1] - 2026-12-06

### Fixed
- 0.5.0 shipped without its 77 item and effect icons (`assets/icons/`): a global git ignore rule for macOS `Icon`
  files also matched the folder, so weapons, armour, equipment, occupations, skills, tomes and the Ill Omens and
  Infection effects showed broken images. The icons are now in the release. Update to 0.5.1; no other change is
  needed (the 0.5.0 art migration already points your world at these files).

### Changed
- The release workflow now runs `tools/check-assets.py` and stops when a pack, script, style or template points
  to a module file that is not in the repository.

## [0.5.0] - 2026-12-06

### Added
- Painted art for the whole module, made with image generation from our own prompts (listed in `docs/ART.md`):
  - 30 creature portraits (actor images) and 30 round tokens with a gold ring, drawn from the bestiary
    descriptions. Each creature now has its own token instead of the missing `default.webp`.
  - 6 Active Effect icons for the Ill Omens and Infection optional rules (the files were missing).
  - 71 item icons (weapons, armour, equipment, occupations, skills, tomes) replace the placeholder SVGs.
- The shield weapons and the Fighting (Shield) skills use the matching shield icon instead of Foundry's generic one.
- Dice So Nice colour sets (when Dice So Nice is active): Imperial, Scriptorium, Legion, Mosaic and Tenebrae, in the
  theme's colours and font, listed under "Cthulhu Invictus". Three textures of our own (white marble, mosaic
  tesserae, wax tablet). The set that matches a player's interface theme becomes that player's default until they
  pick their own. `module.json` now recommends Dice So Nice (verified 5.3.4).
- One-time world migration (GM, on load): world actors, their items, world items, placed tokens (including the
  image and item overrides of unlinked tokens) and chat messages that point to the old `.svg` icons or to the
  missing `default.webp` token now point to the new art. Compendiums you made yourself are not changed.

### Removed
- The placeholder SVG icons (`assets/icons/**/*.svg`), replaced by WebP files.

## [0.4.0] - 2026-12-06

### Added
- Interface themes, chosen by each player under Configure Settings: Imperial (marble and gold), Scriptorium
  (parchment and ink), Legion (bronze and oxblood), Mosaic (tesserae) and Tenebrae (wax tablet and verdigris).
  "Theme Style" picks Colours only or Full skin (fonts, sidebar, chat cards). Default keeps today's look.
  Works with Foundry light and dark modes; text meets WCAG AA. Fonts are bundled (OFL 1.1, no web fonts).

- Character creation for Cthulhu Invictus (see `docs/PLAN-pack-content.md`; values from the *7th Edition Guide to
  Cthulhu Invictus*):
  - A **Cthulhu Invictus** setup for CoC7's Investigator Creation Wizard: the p. 43 skill list, standard
    characteristic rolls, and cash, assets and spending in sestertii from the Status table (pp. 16–17).
  - All 57 occupations have their occupation skills (pp. 26–37), "X or Y" choices, weapon skill groups and
    free choices. Book notes (stat changes, starting spells) are in the description.
  - New skills: Insight, Ranged Weapons (Bow, Crossbow, Net, Sling), Fighting (Shield, Improvised / Small /
    Medium / Large), Fighting (Staff), Fighting (Siege Bow / Siege Launchers), eight Art/Craft and four Science
    specializations named by the occupations.
  - CoC7 9.2 limits most of its core skills to other eras, so they were missing in an Invictus world. The
    skills pack now has Invictus-era copies of the 16 that Invictus uses (Dodge, Climb, Throw, Library Use…),
    with the book's bases: Accounting 10, Animal Handling 10, Jump 25, Library Use 05, Listen 25, Natural
    World 15, Persuade 15, Science (Mathematics) 01, Sleight of Hand 25, Stealth 10, Swim 25, Throw 10.
  - Weapons: thrown versions (Javelin, Pilum, small knife, short spear, rock, axe, dolabra) that use Throw;
    Sling (stone) and Sling (bullet); ammunition items (arrows, bolts, sling bullets).

- Pack content from the book (see `docs/PLAN-pack-content-3.md`; *7th Edition Guide to Cthulhu Invictus*):
  - Bestiary: all 30 creatures rebuilt from their stat blocks (pp. 75–95): characteristics with their rolls,
    HP, MP, DB, Build, MOV and extra movement, armour, attacks per round and Sanity loss. Each rolled attack is
    a weapon linked to its own Fighting or Ranged skill; Dodge and listed skills are skills. Powers are in the
    biography; sources, notes and printed values that do not add up are in the Keeper notes. Five creatures
    have no Invictus stat block and use other books: Lemures (Keeper Rulebook ghost, p. 333), Mi-Go (p. 301),
    Serpent People (p. 303), Werewolf (p. 335) and Sidhe (*Britannia and Beyond* p. 96).
  - Tomes link every suggested spell (pp. 66–70). The Book of Thoth and Lost Histories of Herodotus give
    Occult, the Animus of Grattidia Art/Craft (Potions), the Scrolls of Arax Dream Lore; CoC7 applies these on
    the initial reading.
  - 57 reference spells for the tome spells that have no rules in the Invictus guide. They are marked
    "Reference only" and point to the Keeper Rulebook or the Grand Grimoire; names the guide spells two ways
    are one spell with alternative names.
  - Four shield weapons (Shield, Improvised / Small / Medium / Large, p. 52) that use Fighting (Shield).
  - Journal "Rules Reference": prices and Status (p. 39), armour and shields (pp. 50–53).

### Fixed
- Weapon values now match the book (pp. 54–55). All 29 weapons link to a skill when added to an actor (was 17
  of 21). Bows, crossbows, nets and slings use Ranged Weapons; staff uses Fighting (Staff). Damage now holds
  the dice only: CoC7 adds the damage bonus itself, and the old "+DB" text broke the damage roll. Bows, slings
  and thrown weapons add half DB, crossbows and nets none (Keeper Rulebook p. 409). Ranged and thrown weapons
  hold one shot per use each round (the Rock two), so CoC7 rolls their damage; use CoC7's Reload after a shot.
  The Net does 0 damage and its text gives the DEX check to get free (p. 47).
- Creatures: the old data had broken descriptions, attacks as plain text and wrong DB and Build.
- Equipment prices with a range now show it (Wigs 15–150, Exotic Pets 50–2,500…), services show their unit
  (per visit, per day…). "Wax Writing Table" is now "Wax Writing Tablet".
- Armour descriptions give burden, fit to other SIZ and rounds to don; helmets show their price range and the
  heavy helmet's penalty die; shields show base, damage, absorb/HP, missile deflection and STR/DEX (pp. 51–53).
- Spell sources: each Invictus spell gives its Grand Grimoire page (p. 66 table).
- Tome and artifact descriptions now give the book's full text (pp. 66–73, used with Golden Goblin Press's
  permission), including the shared introductions of two-version tomes. The old summaries dated the fall of
  Carthage to 185 B.C. (Scipio's birth year) and left out rules such as the Eye of the Kyklops needing contact
  with its bearer.
- Artifacts are items, not spells.
- Status tiers and wealth now follow the book table (pp. 16–17): Vagabond 00–09, Poor 10–30, Lower Middle
  31–50, Upper Middle 51–79, Rich 80–99, Super Rich 100, with the book's coinage, daily expenses and assets
  (the old seven tiers and values were not from the book). Vagabond starting coinage shows as "1D6 sestertii".
- Status / Infamy is now CoC7's credit-rating skill (CoC ID `i.skill.credit-rating`, book p. 48), so the
  wizard adds and checks it for the occupation's range and CoC7's cash and assets come from it. It does not
  gain experience (as Credit Rating).
- Read/Write Language is one skill again, base 10% (p. 47), not "Read/Write Language (Any)".
- Bodyguard/Lictor and Centurion/Legionary had Status 0–0; they now allow 20–60 and 0–40, with each role's
  range in the description.
- Compendium data on CoC7 9.2 (see `docs/PLAN-pack-schema.md`). CoC7 dropped many Invictus fields when it
  loaded the packs; they now use CoC7's own fields:
  - Tomes: Sanity loss, study time (weeks), Cthulhu Mythos gains and book type now show on the sheet. Spells
    are linked; the full spell list stays in the description.
    CoC7 no longer logs "Failed data migration" for tomes.
  - Skills, spells and all other items have a CoC ID and the `invictus` era. CoC7's world update no longer
    stops at "Batch set System ID (CoC ID)" for pack items. "Science (Astrology)" and "Science (Augury)" are
    Science specializations; "Other Kingdoms (Any)" asks for a name.
  - Weapons link to their skill by CoC ID. Items and weapons show their price in sestertii.
  - Armour shows its armour value, type and cost in the description (CoC7's armour item has no such fields).
  - Occupations: the skill-point formula is set (including "or" choices); the formula text and suggested
    contacts are in the description.
  - Creatures: description and special abilities are in the biography; Sanity loss is set. MOV is a number;
    Mi-Go and Sidhe keep their flying speed as a "fly" movement entry (CoC7 had cleared "8/9 fly").
  - Values with no CoC7 field are kept in `flags.coc7-cthulhu-invictus.legacy`.
- Character sheet on CoC7 9.x: with the module on, the sheet showed only an empty "Invictus" tab and hid every
  CoC7 tab. The Invictus sheet is now a subclass of CoC7's V3 investigator sheet ("Cthulhu Invictus
  Investigator"): all CoC7 tabs work, and the Invictus tab (helmet ribbon) shows Roman name, Status and wealth,
  religion and Faith.
- Invictus fields save through CoC7's form. Status is rounded and kept in 0–100; Faith is a whole number ≥ 0.
- A malformed stored Invictus flag no longer stops the sheet from opening.
- Open sheets update when an optional rule or the currency unit changes (also token and compendium actors).
- Settings, helpers and templates now register in `init` (no deferred imports); no more deprecation warnings
  for `Actors`, `loadTemplates`, `renderTemplate` or `Math.clamped`.

### Changed
- The Invictus tab takes Status from the Status / Infamy skill when the actor has it (read-only there; edit it on
  the Skills tab). Actors without that skill keep the Status field and their stored value.
- Skills already on an actor keep their old base and name: compendium changes apply when a skill is added.
  To update an existing investigator, delete and re-add the skill (for example Read/Write Language, Library
  Use, Status / Infamy), or edit its base.
- The Invictus sheet registers at `ready` and is the default character sheet only where the world has not
  saved another default and the actor has no sheet of its own. Choose it under Sheet Configuration.
- Invictus data stays in the actor flag `flags.coc7-cthulhu-invictus.invictus`. Every write (sheet, Faith
  commands, API) is validated against the `InvictusActorData` DataModel and replaces the whole object, so
  unknown keys are removed. This deviates from the spec's TypeDataModel: see README, "Data storage".
- Removed the tab-injection fallback for other sheets. The plain CoC7 sheets show no Invictus tab.
- Ignore LevelDB `LOCK` and `LOG.old` files from local pack compiles.
- Releases: notes come from this CHANGELOG's section for the version (a release without one stops), and the
  user guide in `docs/wiki/` is copied to the GitHub Wiki. module.json requires CoC7 9.0 or later (verified 9.2)
  and links the issue tracker and CHANGELOG. The README gives the manifest URL for installing.

### Documentation
- New user guide in `docs/wiki/`: installation, character creation, compendiums, themes, optional rules and known
  issues.

## [0.1.1] – [0.3.1] - 2026-03-15/16

Not recorded here. See the git tags and history (packs split, Roman UI reskin, custom sheet, icons).

## [0.1.0] - 2026-03-15

### Added
- Initial module scaffold (Phase 1 — Foundation)
- `module.json` with CoC7 dependency, V13 compatibility, and compendium pack declarations
- World settings for all optional rules (Infection, Ill Omens, Faith & Luck, Augury, Experienced Investigators) and currency display
- `StatusModel` data model with Status tiers, wealth derivation, and flag-based storage
- Invictus character sheet tab injection via `renderActorSheet` hook
  - Roman Name fields (praenomen, nomen, cognomen)
  - Status score with derived social class label
  - Wealth summary table (starting coin, daily expense, assets)
  - Infamy checkbox
  - Religion/philosophy dropdown (populated from Chapter 6)
  - Faith & Luck fields (conditional on optional rule)
  - Collapsible Status reference table
- Roman-themed CSS with parchment palette and serif typography
- Full English localisation (`lang/en.json`)
- Stub files for Phase 4 optional rules (infection, ill omens, faith & luck, augury)
- Compendium pack folder structure for occupations, skills, equipment, bestiary, tomes & spells, rollable tables, and lore journals
