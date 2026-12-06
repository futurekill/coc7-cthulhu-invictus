# Known Issues

Version 0.4.0, Foundry 13.351, CoC7 9.2.

## Missing art
- Creature tokens point to `assets/tokens/bestiary/default.webp`, which does not exist yet. New art is in progress.
- The Ill Omens Active Effect icons (`assets/icons/effects/omen-*.webp`) do not exist yet.

## Content
- The lore journal pages (setting overview, Roman society, legions and so on) are still placeholders that point to
  the book. The **Rules Reference** journal is complete.
- 57 tome spells are reference only (the guide gives no rules); see [[Compendiums]].

## Not yet tested
- The optional rules (Infection, Ill Omens, Faith & Luck, Augury) have not been tested live on Foundry 13 and
  CoC7 9.2.
- The view of a player who does not own the actor.

## CoC7 limits
- On an unlocked creature sheet the weapon's Skill dropdown is empty (a CoC7 9.2 template issue). The link works:
  the locked sheet shows the skill and attacks roll with it.
- The wizard allows ages 15–89 (the book: 13–70), offers CoC7's modern languages for Language (Own) (type Latin
  instead), lists CoC7's "Street Vendor", and labels the Status range "Credit Rating".
- Vagabond starting coinage is "1D6 sestertii": CoC7's money table takes fixed values, so Cash shows 0; roll once
  and note the result.
- Skills already on an actor keep their old base and name. To update one, delete it and add it again.
- CoC7's V3 characteristic boxes can clip two-digit values at narrow sheet widths.
