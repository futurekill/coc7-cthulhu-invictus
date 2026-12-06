# Changelog

All notable changes to the Cthulhu Invictus Foundry VTT module will be documented in this file.

## [Unreleased]

### Fixed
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
- The Invictus sheet registers at `ready` and is the default character sheet only where the world has not
  saved another default and the actor has no sheet of its own. Choose it under Sheet Configuration.
- Invictus data stays in the actor flag `flags.coc7-cthulhu-invictus.invictus`. Every write (sheet, Faith
  commands, API) is validated against the `InvictusActorData` DataModel and replaces the whole object, so
  unknown keys are removed. This deviates from the spec's TypeDataModel: see README, "Data storage".
- Removed the tab-injection fallback for other sheets. The plain CoC7 sheets show no Invictus tab.
- Ignore LevelDB `LOCK` and `LOG.old` files from local pack compiles.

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
