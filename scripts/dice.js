/**
 * Dice So Nice colour sets, one per interface theme (same palette and font). Registered only when Dice So Nice
 * is active. The set that matches this client's theme becomes its "preferred" default; a player's own Dice So
 * Nice choice still wins.
 */
import { MODULE_ID } from './constants.js';

const DICE = `modules/${MODULE_ID}/assets/dice/`;
const CATEGORY = 'INVICTUS.Dice.Category';

/** Our own textures; the others are Dice So Nice built-ins (paper, metal). */
const TEXTURES = {
  'invictus-marble': { name: 'INVICTUS.Dice.Texture.Marble', composite: 'multiply', source: `${DICE}marble.webp`, bump: '', material: 'glass' },
  'invictus-tesserae': { name: 'INVICTUS.Dice.Texture.Tesserae', composite: 'multiply', source: `${DICE}tesserae.webp`, bump: `${DICE}tesserae.webp`, material: 'stone' },
  'invictus-wax': { name: 'INVICTUS.Dice.Texture.Wax', composite: 'multiply', source: `${DICE}wax.webp`, bump: `${DICE}wax.webp`, material: 'plastic' },
};

/** theme id -> colour set; the fonts are the bundled theme fonts (styles/fonts.css). */
export const DICE_SETS = {
  imperial: { foreground: '#C9A13E', background: '#F3EFE7', outline: '#2A2520', edge: '#D4B25A', texture: 'invictus-marble', material: 'glass', font: 'Inv Cinzel' },
  scriptorium: { foreground: '#8E2A1B', background: '#EFE3C8', outline: 'none', edge: '#A88A5A', texture: 'paper', material: 'wood', font: 'Inv IM Fell English' },
  legion: { foreground: '#F1E6D3', background: '#B8863C', outline: '#3A0D0D', edge: '#8A5A24', texture: 'metal', material: 'metal', font: 'Inv Marcellus SC' },
  mosaic: { foreground: '#F4EBDD', background: '#1F4E79', outline: '#262019', edge: '#C99A2E', texture: 'invictus-tesserae', material: 'stone', font: 'Inv Marcellus' },
  tenebrae: { foreground: '#7FE0C4', background: '#1A2420', outline: '#0C100E', edge: '#3E7F6E', texture: 'invictus-wax', material: 'plastic', font: 'Inv Cormorant Garamond' },
};

/** @param {object} dice3d the Dice So Nice API */
export async function registerDice(dice3d) {
  // Dice So Nice draws the faces on a canvas: the font must be loaded first or the browser default is used.
  await Promise.all(Object.values(DICE_SETS).map(s => document.fonts.load(`600 32px "${s.font}"`).catch(() => null)));
  // addTexture loads the image; a colour set added before it resolves gets no texture.
  for (const [id, t] of Object.entries(TEXTURES)) await dice3d.addTexture(id, { ...t, name: game.i18n.localize(t.name) });
  const mine = game.settings.get(MODULE_ID, 'theme');
  for (const [theme, set] of Object.entries(DICE_SETS)) {
    await dice3d.addColorset({
      name: `invictus-${theme}`,
      description: game.i18n.localize(`INVICTUS.Theme.${theme[0].toUpperCase()}${theme.slice(1)}`),
      category: game.i18n.localize(CATEGORY),
      ...set,
    }, theme === mine ? 'preferred' : 'default');
  }
}
