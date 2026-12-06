# Cthulhu Invictus — Foundry VTT Module

A comprehensive Foundry VTT module bringing the **Cthulhu Invictus** setting to the **Call of Cthulhu 7th Edition** system. Set in the Roman Empire during the reign of Antoninus Pius (145 A.D.), this module adds Roman-era occupations, equipment, creatures, optional rules, Mythos tomes, and setting lore to your CoC7 game.

Based on the *7th Edition Guide to Cthulhu Invictus* by Golden Goblin Press.

User guide: the [project wiki](https://github.com/futurekill/coc7-cthulhu-invictus/wiki) (sources in `docs/wiki/`).
Changes: [CHANGELOG.md](CHANGELOG.md).

## Requirements

- **Foundry VTT** v13+
- **Call of Cthulhu 7th Edition** system (`CoC7`) 9.x by the Miskatonic Investigative Society (tested with 9.2). The
  Invictus sheet extends CoC7's V3 investigator sheet (`CoC7ModelsActorCharacterSheetV3`).

## Features

### Character Sheet Extension

The **Cthulhu Invictus Investigator** sheet is CoC7's V3 investigator sheet plus an **Invictus** tab (helmet ribbon), providing:

- **Roman Name** fields (praenomen, nomen, cognomen)
- **Status** (0–100) with social class from the book's six tiers, Vagabond to Super Rich (pp. 16–17). Status is the
  **Status / Infamy** skill (CoC7's credit-rating skill): the tab shows its value; edit it on the Skills tab. Actors
  without that skill keep a Status field on the tab.
- **Wealth** — starting coinage, daily expenses and assets from Status, in sestertii (the same values as CoC7's
  Cash and Assets)
- **Religion/Philosophy** selection from 17 Roman-era belief systems
- **Faith Points** tracking (when the optional Faith & Luck rule is enabled)

### Compendium Packs (394 entries)

| Pack | Count | Contents |
|------|-------|----------|
| Occupations | 57 | All Invictus occupations (book pp. 26–37): skill points, Status range, occupation skills, choices and weapon skill groups for CoC7's character wizard |
| Skills | 52 | 51 skills for the Invictus era (Insight, Ranged Weapons, Fighting (Shield), Status / Infamy, Empire, Invictus specializations, and CoC7 skills with Invictus bases) and the **Cthulhu Invictus** setup for the character wizard |
| Weapons | 33 | Melee and ranged weapons of pp. 54–55, thrown versions that use Throw, and shields used as weapons |
| Armor | 13 | Armour, helmets and shields, with burden, fit and the shield table (pp. 51–52) |
| Equipment | 91 | General items, services and ammunition with prices in sestertii (ranges and units as in the book) |
| Bestiary | 30 | Creatures of pp. 75–95 with full stat blocks, attacks linked to skills, and five from other books |
| Rollable Tables | 5 | Backstory generators (Traits, Ideology, Significant People, Locations, Possessions) |
| Tomes & Spells | 103 | 21 Mythos tomes linked to their spells, 14 Invictus spells, 57 reference spells, 11 artifacts |
| Journal (Lore) | 10 | Setting overview, Roman society, religion, cults, legions, patrons, and a Rules Reference |

### Optional Rules

Four toggleable optional rule systems, each controlled by world-scope settings:

- **Infection** — Wounds risk infection. CON checks, progressive severity stages (Mild → Severe → Fatal), Active Effect tracking, and healer treatment workflow.
- **Ill Omens** — Augurs consult the gods before undertakings. Science (Augury) rolls determine Favorable/Neutral/Unfavorable results applied as Active Effects. `/omen` chat command.
- **Faith & Luck** — Pious investigators can spend Faith points to modify rolls. Weekly POW-based recovery. `/faith spend` and `/faith recover` chat commands.
- **Augury** — Full 6-type Roman divination system (Ex Caelo, Ex Avibus, Ex Tripudiis, Ex Quadrupedibus, Ex Diris, Ex Infernis). `/augury` chat command with dialog workflow.

### Technical Architecture

- **ESModules** with dynamic lazy imports for all subsystems
- **Sheet subclass** — `InvictusCharacterSheet` extends CoC7's V3 investigator sheet (ApplicationV2). It adds its tab
  through `_prepareContext` / `_renderHTML` and validates its fields in `_prepareSubmitData`. It is registered at
  `ready`, because CoC7 does not export its sheet classes.
- **Flag-based data storage** — see "Data storage" below; CoC7 system data is never changed
- **Public API** at `game.modules.get('coc7-cthulhu-invictus').api` for macro and external access
- **LevelDB compendium packs** with `_source/` JSON files for version control

## Character Sheet

- The module registers **Cthulhu Invictus Investigator** as a character sheet. It is the default where the world has
  no saved default sheet for characters. Otherwise choose it per actor (sheet header → Sheet Configuration) or for
  the world (Configure Settings → Core → Configure Default Sheets).
- The plain CoC7 sheets (V2, V3, Summarized) show no Invictus tab.
- Known limit: an actor whose sheet object was created before the module registered its sheet keeps the old sheet
  until the next reload.

## Data storage

Invictus data lives in the actor flag `flags.coc7-cthulhu-invictus.invictus`:
`{status, infamy, religion, faith: {current, max}, romanName: {praenomen, nomen, cognomen}}`.
Every write is validated against the `InvictusActorData` DataModel and replaces the whole object.

**Deviation from the spec (2.2, 3.1.2):** the spec asks for a TypeDataModel on the actor. A module can only do that by
replacing CoC7's character data model, which the spec also forbids, and CoC7's model drops an unknown
`system.invictus` key when this module is disabled (checked live), so a duplicate, export or compendium import would
lose the data. Flags keep the data safe when the module is off.

Compendium items use CoC7 9.2's own fields (CoC ID, `invictus` era, price, book and occupation fields). Source
values that CoC7 has no field for (armour value and type, weapon hands, the original occupation formula text and
similar) are kept verbatim in `flags.coc7-cthulhu-invictus.legacy`; the readable ones are also in the description.

## Installation

1. In Foundry's **Add-on Modules → Install Module**, paste the manifest URL
   `https://github.com/futurekill/coc7-cthulhu-invictus/releases/latest/download/module.json` and install.
   (Or unzip a release's `coc7-cthulhu-invictus.zip` into `Data/modules/coc7-cthulhu-invictus`.)
2. Install the CoC7 system 9.x first; Foundry 13 is required.
3. Activate the module in your CoC7 world's Module Management settings
4. In CoC7's system settings, set **World Era** to **Invictus**. The module's compendium items carry CoC7's
   `invictus` era: in other eras CoC7 does not offer them by CoC ID (tome spell links, character creation),
   and CoC7's own skills (e.g. Ride) are used instead.
5. Create investigators with CoC7's **Investigator Creation Wizard** and the **Cthulhu Invictus** setup: it offers
   the Invictus skill list, the 57 occupations and money in sestertii.
6. Configure optional rules in Module Settings

## Settings

| Setting | Default | Description |
|---------|---------|-------------|
| `optionalInfection` | `false` | Enable wound infection mechanics |
| `optionalIllOmens` | `false` | Enable omen consultation system |
| `optionalFaithAndLuck` | `false` | Enable Faith points for pious investigators |
| `optionalAugury` | `false` | Enable full augury divination workflow |
| `optionalExperiencedInvestigators` | `false` | Additional skill points at character creation |
| `currencyUnit` | `sestertii` | Display label for currency |
| `theme` (per player) | `default` | Interface theme: Default, Imperial, Scriptorium, Legion, Mosaic, Tenebrae |
| `themeStyle` (per player) | `colours` | Colours only, or Full skin (also fonts, sidebar and chat cards) |

## Interface themes

Each player picks a theme for their own screen under Configure Settings → Cthulhu Invictus. **Default** is the
standard Invictus look and is not changed by the themes. The five themes recolour the CoC7 character and item
sheets, the sidebar and chat cards:

| Theme | Look | Full-skin fonts | Signature |
|---|---|---|---|
| Imperial | marble and gold | Cinzel, EB Garamond | laurel sprig on headings |
| Scriptorium | parchment and ink | IM Fell English, Alegreya | rubricated initials |
| Legion | bronze and oxblood | Marcellus SC, Source Sans 3 | bronze rivets |
| Mosaic | tesserae | Marcellus, Alegreya Sans | tessera band |
| Tenebrae | wax tablet and verdigris | Cormorant Garamond, Spectral | incised lettering |

- Every theme works with Foundry's light and dark modes. Sheets follow the **applications** colour scheme; the
  sidebar and chat follow the **interface** scheme (Configure Settings → Core → User Interface).
- **Colours only** changes the palette. **Full skin** also changes fonts, the sidebar and chat cards.
- All text meets WCAG AA contrast; keyboard focus shows a 2 px ring.
- The fonts are bundled (SIL Open Font License 1.1, see `assets/fonts/FONTS.md`) and load only in Full skin.
  The module loads no fonts from the web. (CoC7 itself still requests Google Fonts.)
- Themes restyle; they do not move or remove anything. Colours only changes colours. Full skin also changes fonts,
  font sizes, borders and some spacing of chat cards and headers. Known limit: CoC7's own skill icon squares and
  weapon toggle buttons keep CoC7's colours.

### Dice So Nice

With the [Dice So Nice](https://foundryvtt.com/packages/dice-so-nice) module active (optional, verified 5.3.4),
five dice colour sets match the themes. Pick one in Dice So Nice's 3D Dice Settings under **Cthulhu Invictus**.
A player who has not picked dice gets the set of their interface theme.

| Dice | Body | Numbers | Font |
|---|---|---|---|
| Imperial | white marble, gold edges | gold, dark outline | Cinzel |
| Scriptorium | parchment | red ink | IM Fell English |
| Legion | bronze metal | ivory, oxblood outline | Marcellus SC |
| Mosaic | lapis tesserae | ivory | Marcellus |
| Tenebrae | dark wax | verdigris | Cormorant Garamond |

With Dice So Nice active, the five dice fonts load at start (from the module, never from the web), whatever the
theme style.

## Project Structure

```
coc7-cthulhu-invictus/
├── module.json                          # Foundry manifest
├── scripts/
│   ├── main.js                          # Entry point, hooks, public API
│   ├── constants.js                     # MODULE_ID
│   ├── settings.js                      # Setting registration (world rules, per-player theme)
│   ├── theme.js                         # Interface theme body classes
│   ├── data/
│   │   └── StatusModel.js               # Status tiers, wealth derivation, flag helpers
│   ├── sheets/
│   │   └── InvictusCharacterSheet.js    # Invictus sheet (subclass of CoC7's V3 sheet)
│   └── optional-rules/
│       ├── infection.js                 # Wound infection system
│       ├── ill-omens.js                 # Omen consultation system
│       ├── faith-and-luck.js            # Faith points system
│       └── augury.js                    # 6-type augury divination
├── templates/sheets/
│   └── invictus-character.hbs           # Handlebars template for Invictus tab
├── styles/
│   ├── invictus.css                     # Roman-themed styling (Default)
│   ├── fonts.css                        # Bundled theme fonts (@font-face)
│   └── themes.css                       # Interface themes (scoped under body.inv-*)
├── lang/
│   └── en.json                          # English localization (~180 keys)
├── tools/check-assets.py                # Release check: every referenced asset exists
├── packs/
│   ├── occupations/_source/             # 57 occupation Items
│   ├── skills/_source/                  # 51 skill Items + the Invictus setup
│   ├── weapons/_source/                 # 33 weapon Items
│   ├── armor/_source/                   # 13 armour Items
│   ├── equipment/_source/               # 91 item Items
│   ├── bestiary/_source/                # 30 creature Actors
│   ├── rollable-tables/_source/         # 5 backstory RollTables
│   ├── tomes-and-spells/_source/        # 103 tomes, spells, artifacts
│   └── journal/_source/                 # 10 lore JournalEntries
└── assets/
    ├── art/bestiary/                    # Creature portraits (actor images)
    ├── tokens/bestiary/                 # Round creature tokens
    ├── icons/                           # Item and effect icons (see docs/ART.md)
    ├── fonts/                           # OFL theme fonts + FONTS.md
    └── ui/laurel.svg                    # Imperial theme ornament (our own drawing)
```

## Related Modules

- **[coc7-britannia-beyond](../coc7-britannia-beyond/)** — British Isles expansion (requires this module)

## Credits

- **Setting**: *Cthulhu Invictus* by Oscar Rios, published by Golden Goblin Press
- **System**: Call of Cthulhu 7th Edition system for Foundry VTT by the Miskatonic Investigative Society
- **Module Development**: Built with assistance from Claude (Anthropic)

## License

This module is a fan-made digital implementation for personal use. The Cthulhu Invictus setting, Call of Cthulhu, and related intellectual property belong to their respective rights holders. Confirm licensing with Golden Goblin Press and Chaosium Inc. before any public distribution.
