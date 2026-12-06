# Art

All raster art in `assets/art/`, `assets/tokens/` and the `.webp` files in `assets/icons/` was generated
with OpenAI image generation (through the Codex CLI) from the prompts below, then resized and converted to WebP.
Creature prompts follow the creature descriptions in the module's bestiary entries (Invictus guide pp. 74-89).

## Shared style

Painterly fantasy RPG illustration, rich oil-paint brushwork, soft directional candle-like lighting, dark vignette edges, faint aged-parchment texture. Ancient Roman Empire world (1st-2nd century AD) with a dark Lovecraftian undercurrent. Palette: antique gold #C4A035, deep oxblood red #8B1A1A, aged parchment #E8DCC8, dark brown #2C1810, steel blue #8899AA; eldritch purple #4A2066 and sickly green #2E5A2E only for supernatural things. Not flat, not cartoon, not photoreal. No text, no letters, no inscriptions, no watermark, no border, no frame. No nudity: any humanoid is clothed, draped, or covered by hair, scales or shadow. No fasces, no raised-arm salutes.

## Formats

| Kind | Prompt frame | Output |
|---|---|---|
| portrait | Square creature portrait. The creature is centred and fills most of the frame, head and upper body clearly visible, so it still reads when cropped to a small circle. Dark atmospheric background suited to its lair. Menacing and alien, not cute. | `assets/art/bestiary/*.webp` 512 px (actor image); `assets/tokens/bestiary/*.webp` 400 px round token with a gold ring |
| icon | Square inventory icon. A single centred subject on a plain dark brown radial background. Clean bold silhouette readable at 40 pixels. | `assets/icons/<group>/*.webp` 256 px |
| effect | Square status-effect icon. A single centred subject on a plain very dark background. Bold simple silhouette readable at 32 pixels. | `assets/icons/effects/*.webp` 128 px |

## Prompts


### bestiary

- `apepi-serpent-of-night` (portrait): APEPI, SERPENT OF NIGHT, an avatar of the serpent god: an enormous black cobra rearing up, its spread hood covered in iridescent scales shaped like an Egyptian pharaoh's striped headdress, burning red eyes, a whip-like tail. Night-dark Egyptian temple with torchlight.
- `basilisk` (portrait): A BASILISK: a goose-sized reptile from another dimension, bat-like leathery wings, a rooster-like head, and on its crest a frilled lid half-open over a glossy black orb that seems to swallow light. Scaly mottled body, talons. Dark ruined Roman stonework.
- `bouda` (portrait): A BOUDA, a North African shapechanger caught mid-change from a human smith into a very large spotted hyena: hyena head and shoulders, bristling mane, a leather smith's apron still hanging on it, glowing forge embers behind. Savage.
- `centaurs` (portrait): A CENTAUR: the body of a horse joined to a muscular, weathered human torso wearing a hide wrap, wild hair, holding a crude stone-tipped spear. Primitive, skittish and hostile. A remote dark forest.
- `cerberus-hounds` (portrait): A CERBERUS HOUND: a bear-sized black guardian hound with three snarling heads and a living serpent for a tail, standing before the bronze door of an ancient treasure vault. Red eyes, heavy studded collars.
- `children-of-the-lamia` (portrait): A CHILD OF THE LAMIA: a pale young woman in a simple Roman tunic who looks human except for slit reptilian golden eyes and long hollow fangs bared in a faint smile. Basking in a thin shaft of sunlight in a ruined courtyard. Unsettling.
- `chimera` (portrait): A CHIMERA: the body and main head of a lion, a goat's head growing from its back breathing a jet of fire, a serpent for a tail, and ragged bat-like wings. Bursting from the split roots of an ancient gnarled oak. Monstrous.
- `cyclopes` (portrait): A CYCLOPS: a twenty-foot one-eyed giant craftsman with a single great central eye, wild beard, leather smith's apron, holding an enormous forge hammer, lit by the glow of a cave forge. Brutish and massive.
- `dryads` (portrait): A DRYAD: an alien plant mimicking an oak in midsummer leaf, from whose trunk grows a lure shaped like a beautiful woman, but up close her sticky skin is pale fungal tissue and root-like tendrils trail from her fingers. Leaves cover her body. Dark sacred grove, sickly green glow. Beautiful and wrong.
- `giants` (portrait): A GIANT: a savage human-shaped giant fifteen feet tall in crude furs and scraps of armour, carrying a tree-trunk club, looming over a broken Roman milestone in remote mountains. Cruel, territorial.
- `gorgons` (portrait): A GORGON: a long serpentine body with a shifting, oil-sheen hide rising to a humanoid torso with an oblong toothless head, two huge glossy black orbs for eyes, and a crown of a dozen writhing tendrils each with tiny eyes and a mouth. Hyperborean ruins with a half-calcified stone victim. Alien horror.
- `griffons` (portrait): A GRIFFON: lion-bodied with the head, foreclaws and great wings of an eagle, a gate guardian standing before a shimmering dream-gate between pillars of black stone. Fierce and majestic.
- `harpies` (portrait): A HARPY: a huge filthy vulture with taloned feet and the head of a woman with greasy matted hair, perched on a ruined column, shrieking. Alien, from the moons of Saturn; faint ringed planet in a dark sky.
- `hydrae` (portrait): A HYDRA: a huge amphibious serpent with a back frill and seven heads, each with gills, small horns and many sharp teeth, rising from a misty salt marsh at night. Monstrous.
- `izdonarii` (portrait): AN IZDONARI sorcerer-lord: a tall, cruel aristocrat in a Roman senator's purple-bordered robes, its true form showing: fine grey fur, cat-like ears, one curved horn from the brow, and old scars on its flanks where a second pair of arms was cut away. Cold alien eyes. Marble palace at night, faint purple sorcery.
- `lamias` (portrait): A LAMIA: the upper body of a beautiful dark-haired woman in jewelled serpent-cult adornments and a draped shawl, the lower body a huge coiled serpent, two pet snakes curling around her arms, in a ruined temple of the serpent god. Seductive and deadly.
- `lemures-ghost` (portrait): A LEMUR, a restless Roman ghost: a dim, misty, translucent figure in a ragged toga with an anguished hollow face, clawing hands reaching out, haunting a dark Roman house atrium lit by one oil lamp. Cold blue-grey light.
- `manticores` (portrait): A MANTICORE: a huge shaggy red lion with a spiked scorpion-like tail raised, and a bearded human face full of anguish and hunger, rows of teeth. A remote rocky wilderness at dusk.
- `mermaids` (portrait): A MERMAID of the deep: scaled and finned, webbed hands, gills on the neck, huge unblinking eyes and a maw of needle teeth, long wet hair over her shoulders, half out of black sea water beside a coastal rock. Predatory, not pretty.
- `mi-go` (portrait): A MI-GO: a pinkish five-foot fungoid crustacean alien with membranous bat-like wings, many jointed limbs with pincers, and a convoluted ridged head of short antennae glowing in shifting colours, hovering in a mountain mine at night.
- `minotaurs` (portrait): A MINOTAUR: a huge bull-headed man, heavily muscled, in a gladiator's leather harness, gripping a great double-headed labrys axe, in a torchlit stone labyrinth corridor. Hungry and fierce.
- `nemesis` (portrait): NEMESIS, goddess of retribution: a handsome stern woman in dark flowing robes with great black wings spread behind her, holding a long double-edged sword. A dreamlike starry void. Divine and terrible.
- `pegasi` (portrait): A PEGASUS: a wild white winged horse rearing on a high mountain plateau, great feathered wings spread, mane streaming. Moonlit clouds. Proud, untamed.
- `satyrs` (portrait): A SATYR: a man with goat legs, small curled horns, coarse hair, a leering drunken grin, holding a wine cup of milky black liquid, a goatskin about his hips. Moonlit grove with a broken festival altar. Unwholesome.
- `serpent-people` (portrait): A SERPENT MAN sorcerer: an upright serpent with an ophidian head, scales, arms and legs and a tail, wearing refined dark robes with gold trim, holding a glowing ritual blade. Ancient underground citadel. Intelligent and cold.
- `sidhe` (portrait): A SIDHE: a young, beautiful, slender figure of otherworldly grace with pale luminous skin and long silver hair, in elaborate leaf-green robes, standing in a fairy ring by an earthen mound under a twilight sky. It casts no shadow. Cold and self-serving.
- `sirens` (portrait): A SIREN: a beautiful woman above the waist, in a draped sea-green garment, with predatory bird legs ending in hooked talons, perched on a sea rock with a shipwreck below. Cunning killer, faint alien light in her eyes.
- `striges` (portrait): A STRIX: an owl-like hunter from Mars with pupil-less olive eyes, metallic bronze feathers, a second smaller pair of wings and a short tail, swooping out of a dark cave mouth at night. Alien and predatory.
- `the-furies` (portrait): THE FURIES: two humanoid female figures of burnt black cinder and ash, cracked charred skin with glowing orange veins showing through, white-hot eyes, ash trailing as they walk forward side by side. Their bodies are featureless charcoal. Dark night road.
- `werewolf-lycanthrope` (portrait): A WEREWOLF (versipellis): a half-human wolf beast mid-transformation, torn Roman tunic, clawed hands, wolf muzzle snarling, under a full moon in a dark Roman cemetery.

### effects

- `omen-favorable` (effect): A FAVOURABLE OMEN for a Roman augury: a white eagle in flight from the right, golden morning light, a laurel sprig below.
- `omen-neutral` (effect): A NEUTRAL OMEN for a Roman augury: a bronze augur's curved staff (lituus) with a single grey feather, hazy overcast light.
- `omen-unfavorable` (effect): An UNFAVOURABLE OMEN for a Roman augury: a dead black crow beside a cracked clay sacrificial bowl with spilled dark blood, a faint sickly green glow.
- `infection-mild` (effect): A MILD INFECTION: a linen bandage on a forearm with a small reddened, swollen wound, warm amber tones.
- `infection-severe` (effect): A SEVERE INFECTION: a festering wound with dark spreading veins under a soiled bandage, sickly green and red tones.
- `infection-fatal` (effect): A FATAL INFECTION: a blackened gangrenous hand beside a Roman funerary coin (Charon's obol), deathly grey-green tones.

### tomes

- `book` (icon): An ancient leather-bound codex with brass clasps and a faintly glowing eldritch symbol tooled into the cover, Mythos feel.
- `spell` (icon): A circle of glowing purple arcane sigils (no letters) hovering above a wax tablet, eldritch energy.
- `artifact` (icon): A strange golden relic amulet with an embedded red gem, radiating faint power, ancient and unsettling.

### weapons

- `axe-dolabra` (icon): A Roman dolabra: military pickaxe and entrenching tool, wooden handle, iron axe-and-pick head, angled 45 degrees.
- `bow-eastern-recurve` (icon): A compact Parthian/Scythian composite recurve bow of horn and sinew layers, strung, angled 45 degrees.
- `bow` (icon): A plain wooden self-bow, simple and utilitarian, strung, angled 45 degrees.
- `cestus` (icon): A Roman cestus: boxing hand wrap of leather straps with bronze studs.
- `club-large` (icon): A heavy two-handed wooden club, crude and brutal, angled 45 degrees.
- `club-small` (icon): A one-handed wooden cudgel, angled 45 degrees.
- `crossbow-arcuballista` (icon): A Roman arcuballista: heavy wooden-stocked crossbow with metal arms, angled 45 degrees.
- `great-axe` (icon): A massive two-handed barbarian war axe with a broad iron head, angled 45 degrees.
- `knife-large-pugio-sica-saex` (icon): A Roman pugio military dagger with a leaf-shaped blade and ornate bronze guard, angled 45 degrees.
- `knife-small` (icon): A simple small iron utility knife with a wooden handle, angled 45 degrees.
- `net` (icon): A gladiator's net (rete) with small lead weights along its edges, loosely gathered.
- `pilum-thrusted` (icon): A Roman pilum: heavy javelin with a long thin iron shank and small pyramid tip on a wooden shaft, angled 45 degrees.
- `sling` (icon): A leather sling pouch with braided cords and a smooth stone.
- `spear-long-hasta` (icon): A long Roman hasta thrusting spear with a leaf-shaped iron head and butt spike, angled 45 degrees.
- `spear-short-javelin` (icon): A light throwing javelin, short and thin, angled 45 degrees.
- `staff` (icon): A plain wooden fighting staff with a brass cap, angled 45 degrees.
- `sword-falcata-gladius` (icon): A Roman gladius short sword, straight double-edged steel blade, waisted bone grip, round wooden pommel, brass guard, angled 45 degrees.
- `sword-khopesh` (icon): An Egyptian khopesh sickle-sword with a forward-curving bronze blade, angled 45 degrees.
- `sword-long-spatha-long-saex-great-falx` (icon): A Roman spatha cavalry longsword, long narrow straight blade, angled 45 degrees.
- `sword-short-falx` (icon): A Dacian falx: a curved blade with the cutting edge on the inner curve, angled 45 degrees.
- `trident` (icon): A gladiator's three-pronged iron trident on a wooden shaft, angled 45 degrees.

### armor

- `chainmail` (icon): A Roman lorica hamata chain mail shirt with shoulder doubling, displayed flat.
- `hardened-leather` (icon): A boiled hardened-leather cuirass with riveted plates, on a stand.
- `heavy-helmet` (icon): A Roman Imperial Gallic helmet with a full face guard, neck guard and a tall red horsehair crest.
- `improvised-shield` (icon): A rough improvised shield of battered wooden planks, crude.
- `large-shield` (icon): A Roman legionary scutum: large curved rectangular red shield with gold wing decorations and a central bronze boss.
- `leather-rings` (icon): A leather jerkin with sewn-on iron rings.
- `leather-scales` (icon): A leather armour shirt of overlapping leather scales.
- `light-helmet` (icon): A simple bronze skullcap helmet with cheek guards.
- `lorica-segmentata` (icon): Roman lorica segmentata: segmented plate armour with horizontal iron bands and brass clasps, on a stand.
- `medium-helmet` (icon): A Roman Imperial Gallic helmet with neck guard, cheek guards and brow ridge, no crest.
- `medium-shield` (icon): A round clipeus shield with a red field and a gold boss.
- `small-shield` (icon): A small round parma auxiliary shield.
- `soft-leather` (icon): A simple soft leather jerkin with a belt.

### equipment

- `animal` (icon): A pack mule's head with a rope halter beside a bulging saddle bag.
- `camping` (icon): A small Roman leather tent (papilio) with stakes and rope.
- `clothing` (icon): A folded draped Roman toga with a gold fibula brooch.
- `container` (icon): A leather drawstring pouch and satchel.
- `food` (icon): A two-handled Roman wine amphora with bread and olives.
- `light` (icon): A Roman clay oil lamp (lucerna) with a flickering flame.
- `luxury` (icon): An opulent Roman gold ring with a ruby and a pearl necklace.
- `map` (icon): An aged partially rolled parchment map with painted coastlines, no lettering.
- `misc` (icon): A small heap of Roman bronze and silver coins with a leather purse, coin faces worn smooth.
- `music` (icon): A Roman cithara lyre with strings and curved arms.
- `service` (icon): A Roman bath strigil and oil flask beside a folded towel, suggesting hired services.
- `tool` (icon): A Roman smith's hammer and iron tongs crossed.
- `transport` (icon): A small two-wheeled Roman travelling cart (carpentum) with a canopy, in profile, no animal.
- `writing` (icon): A papyrus scroll partly unrolled with a reed pen and an ink pot, lines of scribbles but no legible letters.

### occupations

- `military` (icon): A Roman legionary galea helmet in profile with a red crest, two crossed gladii behind.
- `religious` (icon): A small stone altar with a sacred flame burning, a sacrificial patera bowl beside it.
- `scholarly` (icon): An open scroll with a reed pen, ink pot and a small oil lamp, no legible letters.
- `noble` (icon): A gold laurel wreath resting on a purple-bordered folded toga.
- `trade` (icon): A blacksmith's anvil with hammer and glowing sparks.
- `entertainment` (icon): Classical comedy and tragedy theatre masks tied with a ribbon.
- `underworld` (icon): A hooded figure in shadow holding a drawn dagger.
- `travel` (icon): A Roman milestone on a paved road with a traveller's staff and cloak, no lettering.
- `civic` (icon): A Roman Corinthian column capital with a rolled decree scroll, no lettering.

### skills

- `drive-teamster` (icon): A cart wheel with leather reins and a whip.
- `empire` (icon): A Roman eagle standard (aquila) on a pole with a plain red vexillum banner, no lettering.
- `oratory-rhetoric` (icon): An orator's raised hand above the speaker's platform (rostra) decorated with ship prows.
- `other-kingdoms` (icon): An ancient painted map of the Mediterranean and distant lands, no lettering.
- `pilot-boat` (icon): A Roman galley with a square sail and oars on waves.
- `readwrite-language` (icon): A wax writing tablet with a bronze stylus scratching marks, no legible letters.
- `repair-devise` (icon): Bronze gear wheels of an ancient mechanism with a small hammer.
- `ride` (icon): A horse's head in profile with an ornate bridle and reins.
- `science-astrology` (icon): A bronze armillary disc against a night sky of stars, constellation lines and a crescent moon.
- `science-augury` (icon): A Roman augur's curved staff (lituus) with birds in flight against the sky.
- `status-infamy` (icon): A gold coin with a laureate emperor's profile, its face worn, no lettering, beside a cracked one.

## Regenerating

Tokens: the portrait is cropped to a 400 px circle and given a dark-brown and gold ring (ImageMagick).
Keep new art in the same style block so the set stays consistent.

## Dice textures

`assets/dice/marble.webp`, `tesserae.webp` and `wax.webp` are greyscale textures for the Dice So Nice colour sets
(`scripts/dice.js`). They were generated the same way (seamless, evenly lit, greyscale) and then lightened with
ImageMagick so that Dice So Nice's multiply blend keeps the dice colour.
