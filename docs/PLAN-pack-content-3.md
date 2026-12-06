# Plan: Phase 3 — armour, equipment, tomes, spells, artifacts and bestiary — revision 3 (after Codex rounds 1–2)

Follows `PLAN-pack-content.md` (Phase 2). Source: *The 7th Edition Guide to Cthulhu Invictus* (book page = PDF
page − 2). Every value below was read from 150 dpi page renders, not from the PDF text layer.

## Problems found (2026-12-06)
1. **Bestiary (30 creatures, pp. 75–96)** is broken. Example: Basilisk (p. 76).
   - Its description is a garbled PDF fragment.
   - Attacks are plain strings in `flags.coc7-cthulhu-invictus.attacks`, and no weapon items exist.
   - There are no skill items (no Dodge).
   - The armour text is cut off ("…because").
   - DB is "+0" and Build is 0, but the book gives −2 for both.
   - Movement has no flight (the book gives 9/25 flying).
   - Special powers (the Paralytic Orb) are missing.
2. **Artifacts (11, pp. 71–73)** are stored as `spell` items: Black Steel, Blade of the Haruspex, Blood Blades,
   The Coin of the Traveler, Eye of the Kyklops, Hastam Deorum, Hastorang Lamp, The Silks of Arachne, Somnia
   Elixir, The Starfinder, The Watchful Pet.
3. **Tomes (21, pp. 66–70)** link almost none of their suggested spells. About 64 suggested spells have no item.
   Five tomes lack their gains to other skills:
   - Animus of Grattidia: Potions +5.
   - The Book of Thoth: Occult +5.
   - The First Scroll of Arax: Dream Lore +10.
   - The Second Scroll of Arax: Dream Lore +10.
   - Lost Histories of Herodotus: Occult +1/+4.
4. **Spells (14 items, p. 66 table)** carry wrong source notes. Create Curse Tablet and Evil Eye say "unique to
   the 7th Edition Guide", but the p. 66 table lists them in the *Grand Grimoire of Cthulhu Mythos Magic*
   (pp. 86, 113) like the other twelve.
5. **Equipment (88 book items, p. 39)** keeps only the low end of a price range and drops the unit. Ranges:
   Wigs/Toupees 15–150, Bird (common) 10–100, Bird (exotic) 200–1,200, Exotic Pets 50–2,500, Diversion 1–5,
   Jewelry 5–100, Map 2–25, Musical Instrument 5–50, Tool Large 2–10, Tool Small 1–5. Services all have a unit:
   Augur 5–25 per reading, Barber 1–4 per visit, Bathhouse 1–10 per visit, Brothel 1–50 per visit,
   Doctor/Surgeon/Healer 5–20 per HP healed, Entertainer 1–5 per hour per performer, Guide/Translator 1–10 per
   day, Messenger/Delivery 1–4 per mile. The Status price rule (p. 39: 50% / ×1 / ×5 / ×10 / ×100) is nowhere.
6. **Armour (13, pp. 50–52)**: values and costs match.
   - "Fits other SIZ" (p. 51) and the burden rule are missing.
   - Helmet costs are ranges (10–25, 50–250, 200–400); the pack keeps only the minimum.
   - The shield rows of the p. 52 table (damage, absorb/HP, deflect missile, STR/DEX) are missing.
   - Shields have no weapon item, although p. 52 lets a shield attack with Fighting (Shield).

## Copyright rule (the repo is public)
- Store game statistics and procedures in full: numbers, dice, skills, costs, rolls and page references.
- Descriptions and special-power rules are written fresh in our own words while reading the page render, with
  the page cited. Never copy book prose.
- Check: a script warns on runs of 8+ consecutive words shared with the text layer. It is only a warning: the
  reviewer (Codex) also compares every descriptive passage and special power with the page renders. Spell items for spells whose rules are in another book (Keeper Rulebook, *Grand Grimoire*) hold the
  name, alternative names, the tome(s) that suggest it and the source reference, but no rules text.

## Design
All new documents follow the Phase 1 rule: CoC ID, `eras: {invictus: true}`, `priority: 1`, `lang: "en"`,
deterministic `_id` from the sha1 of the CoC ID. Existing `_id`s are kept where a document already exists.

### A. Bestiary (rebuild all 30)
- 25 creatures have stat blocks in the Invictus guide (pp. 75–95).
- Five have none (the guide mentions some only as lore). User decision (2026-12-06): rebuild them from other
  books, citing the book and page in each:
  - Lemures: the guide gives only lore (pp. 12, 57). Built on the Keeper Rulebook Ghost (p. 333): INT and POW
    only, set by the Keeper; Sanity at most 1D8; opposed-POW drain.
  - Mi-Go (p. 301), Serpent People (p. 303), Werewolf (p. 335): Keeper Rulebook.
  - Sidhe: *Britannia and Beyond* p. 96.
- Keeper Rulebook page = PDF page − 1.

Per creature, from its stat block:
- **Characteristics:** `value` = book average, `formula` = book roll (e.g. STR 35, "2D6*5"). Where the book gives
  only a value, the formula stays "". One exception: Satyrs STR is printed "(3D6+12) x12", an obvious typo for x5
  (its average 110 fits x5). The formula is stored as x5 and the Keeper notes give the printed form. All other
  rolls stay as printed; where a printed average does not fit its roll (more than 10 points off), the Keeper notes say so.
- **Attributes:**
  - HP, MP, DB, Build and MOV take the book values, with `auto: false` on each, so CoC7 does not re-derive them
    (it derives every attribute whose `auto` is true). The live check reads the final derived values.
  - `mov.value` = the first (walking) move. Extra modes go to `special.movement` as `{value: <number>, type:
    <a key of CONFIG.Token.movement.actions>}` (`fly`, `swim`, `burrow`). Limits (Basilisk: fly 25 for four
    rounds only; Chimera: fly 1 round unless gliding) and form-dependent moves (Bouda: 20 as a hyena) go in the
    Keeper description and the actor's movement note.
- **Special values:**
  - `special.attacksPerRound` is a string field: the book value as text ("1", "3", "2 per Fury").
  - Sanity loss goes to `special.sanLoss` {checkPassed, checkFailled}.
  - `attribs.armor.value` holds the armour points, or "" with `armor.notes` true and the armour rule in the
    Keeper description when it is not a number (Basilisk).
- **Embedded items:**
  - A CoC7 weapon holds no percentage; its linked skill does. So every rolled attack gets an embedded skill at
    the book % and a weapon of the same attack name linked to that skill. Melee attacks: specialization
    "Fighting", property `fighting`, e.g. "Fighting (Sharp Talons)" 35%. Ranged attacks (Apepi's Venom Spit
    100%, the Manticore's Quill/Sting 40%): specialization "Ranged", property `ranged`, e.g. "Ranged (Venom
    Spit)", and the weapon is `rngd`. The weapon has: damage dice, `addb: true` when the book adds DB, `rngd` for
    ranged attacks (with ammo/bullets ≥ 1 as in Phase 2).
  - Attacks "by weapon type" (Bouda, Centaurs, Cyclopes, Giants, Gorgons) get the skill but no extra weapon;
    the description says to use a Weapons-pack item.
  - Opposed checks and auras (Gaze, Hypnotic Gaze, Pheromones, Paralytic Orb) are not weapons. They are special
    powers in the Keeper description. Weapons exist only where the book gives a rolled attack with damage.
  - Effects with no printed attack roll (Chimera breath, once every four rounds) are powers, not weapons.
    Maneuvers that drain a characteristic instead of HP (Children of the Lamia, Bite and Hold) get the skill only.
  - One `skill` item each for Dodge (where listed) and every listed skill, at the book %.
  - Spells the book lists for a creature: linked by CoC ID when an item exists, else named in the description.
- **Text:**
  - `infos.type` = the book's subtitle (e.g. "Paralytic Brood Parasite").
  - `biography.personalDescription` = 2–4 sentence paraphrase.
  - `description.keeper` = paraphrased special powers, with page refs.
- **Clean-up:** remove the broken flags (`attacks`, `armorValue`, `specialAbilities`, `skills`, `legacy`); keep
  `source`.
- **Data file:** `bestiary-book.py` (scratchpad) holds every stat block, read from the page renders. Codex reviews
  the whole file against all renders (pp. 75–96), not a sample. The build script reads only that file and
  asserts each built actor equals it field by field.
- **DB and Build:** the Invictus guide's DB/Build are often one step below the Keeper Rulebook table for the
  printed STR+SIZ (e.g. Centaurs 305 → table +4D6/5, book +3D6/4). Rules as written: store the printed values
  with `auto: false`. The build script lists every mismatch for the user; no silent correction.
- **Book errata:** values that look like misprints stay as printed and are listed in the description and in a
  list for the user (e.g. Apepi INT 900; Dryads INT roll "3D6+2 x 5" with average 50).

### B. Artifacts
Convert the 11 to CoC7 `item` documents. They keep their names, images and `_id`s, with CoC ID
`i.item.<kebab>` (was `i.spell.<kebab>`). Each item holds:
- "Used by" and the rules as a paraphrase, with the page (pp. 71–73).
- `price` empty.
- `flags.coc7-cthulhu-invictus.category = "artifact"`.
No weapon items for the bladed artifacts: their effects are modifiers to an existing weapon, written in the
description.

### C. Tomes
- `itemKeys` = the CoC IDs of every suggested spell (order as printed).
- CoC7 (read in `grantInitialReading`) applies `gains.occult` and `gains.others` only on the **initial
  reading**, and only when `type.occult` / `type.other` is true. Full study applies only the Mythos gain.
  - Book of Thoth: `type.occult = true`, `gains.occult = 5`.
  - Lost Histories: `type.occult = true`, `gains.occult = 1` (initial). The full-study +4 cannot be expressed:
    the description and the Keeper text say "on full study the Keeper grants Occult +4" (manual).
  - Animus of Grattidia: `type.other = true`, `gains.others = [{name: "Art/Craft (Potions)", value: "5"}]`.
  - First and Second Scroll of Arax: `type.other = true`, `gains.others = [{name: "Dream Lore", value: "10"}]`.
    Dream Lore is not an Invictus skill. Test what CoC7 does when the reader lacks it; if it fails, keep the
    gain only in the description.
  - The book prints a single value for these gains, without initial/full. CoC7 grants them on the initial
    reading; the description says so.
  - Test both reading stages live (initial and full) for Thoth, Animus and Lost Histories.
- The description of each tome gets its suggested-spell list and its page.

### D. Spells
- Fix the source note of all 14 existing spell items: "*Grand Grimoire of Cthulhu Mythos Magic*, p. N" from the
  p. 66 table (Child of the Sphinx (Summon) = p. 83 as "Create").
- New spell items for each suggested spell without an item (about 64).
  - Name: the Invictus name as printed. `description.alternativeNames`: the name in parentheses (e.g. "Contact
    Deity/Cthulhu").
  - Description: "Suggested in: <tomes> (book pp. …)". Rules: see the core book that defines the spell (Keeper
    Rulebook or *Grand Grimoire*), named by its core name only; no page unless we can verify it.
  - `type` flags (call, dismiss, contact, summon, bind, gate, enchantment) set from the name.
  - Reference only: CoC7's default costs are 0 and the cast button would charge nothing. So each reference
    spell gets `castingTime: "See source"`, `costs.others: "See source"`, and its description starts with
    "Reference only: costs and rules are in <book>." The 14 existing spells get the same. Test learning one from
    a tome and pressing cast: it must not look like a valid zero-cost spell without that warning.
  - Duplicates merge by core name. Example: "Call/Dismiss Rlim Shaikorth" (p. 66) and "Call/Dismiss The Bringer
    of Winter (Rlim Slaikorth)" (p. 69) are one item with both names. The printed spellings stay as alternatives.
- Exact names come from the page renders (pp. 66–70), not the text layer.

### E. Equipment
- `price.invictus` = the book string with range and unit (e.g. "1–4 sestertii per visit").
- `legacy.cost` = {value: low, max: high, unit, per}.
- Check every caller of `legacy.cost` and the price formatter (`invictusFormatCoin`, item sheets) so a range
  still shows.
- The Status price rule (p. 39: 50% / ×1 / ×5 / ×10 / ×100+) and the ±25% craftsmanship variation go into the
  journal pack's economy page; if none exists, add a short page "Prices and Status".
- Item `price` is a TypedObjectField: `{invictus: "<string>"}`, or `{}` when there is no price (never `""`).

### F. Armour
- Body armour descriptions get "Fits other SIZ: …" and the burden rule (p. 51).
- Helmets: `legacy.cost` {value: low, max: high}; the description shows the range and "price agreed with the
  Keeper" (p. 52).
- Shields: the description gets base %, damage, absorb/HP, deflect missile and STR/DEX (p. 52).
- A journal page "Armour and Shields" (paraphrase, pp. 50–53): roll armour each hit; total = armour + helmet +
  wielded shield (centurion example 1D8+1D2+1D4); heavy helmet = one penalty die on sight, hearing and speech
  skills; piecemeal armour 1D4+1 (mostly metal) or 1D2+1 (mostly non-metal); defending with a shield (Fighting
  (Shield) instead of Dodge; several attacks can be blocked, but later attacks on the shield-user that round get
  one bonus die, not for missiles), full defence (bonus die on each Fighting (Shield) roll that round),
  a failed block still gives the shield's armour; when fighting back with a shield, a draw keeps the shield's
  armour, but an attacker who wins (higher level of success) bypasses the shield, blocking missiles (Medium: one penalty die, Large: two, crouched,
  losing next action), shield life (absorb, then the shield takes the rest; at 0 HP it blocks that blow then
  breaks; repair 20 min per HP, 50% of cost, Repair/Devise). Each rule is checked against the renders.
- **New weapons:** Shield (Improvised, Small, Medium, Large).
  - Skill: `i.skill.fighting-shield-<size>`.
  - Damage: 1D2 / 1D3 / 1D4 / 1D4+1 with `addb`.
  - Melee; no price except the shield's own.
  - Weapons pack 29 → 33.

## Out of scope
Removing CoC7 core skills from character creation; occupations; new art.

## Checks
1. Build asserts:
   - 30 creatures; each equals its `bestiary-book.py` entry field by field (characteristics, attributes with
     `auto: false`, movement, attacks per round, each attack's skill % and damage, skills, armour, Sanity).
   - Every weapon links to an embedded skill of the same actor; no `flags…attacks`.
   - Tome gains, type flags and `itemKeys` equal the reviewed tome table; equipment ranges and units equal the
     p. 39 table; shield values equal the p. 52 table.
   - Item and weapon `price` are objects.
   - 11 artifacts of type `item`.
   - Every tome `itemKeys` entry resolves to one document.
   - 33 weapons.
   - No book prose longer than 25 consecutive words (spot-check script against the text layer).
2. Live:
   - Compile, then check 0 invalid documents and that every key resolves.
   - Drag Basilisk to a scene: derived DB −2, Build −2, MOV 9, fly 25, Talons roll against 35% and deal 1D3−2,
     Dodge 55.
   - Read Thoth, Animus and Lost Histories with a test reader (initial, then full): the gains are as described.
   - Open a tome and its spells; add Shield, Medium to an actor: it links Fighting (Shield, Medium).
   - The equipment price shows "1–4 sestertii per visit".
3. Codex reviews the full bestiary data file and all descriptions against the renders before the build.
