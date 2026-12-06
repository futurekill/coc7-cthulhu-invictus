/**
 * One-time world migration for the painted art that followed 0.4.0 (CHANGELOG): the placeholder icons
 * `assets/icons/<group>/<name>.svg` became `.webp` (bestiary icons moved to `assets/art/bestiary/`), and creature
 * tokens that point to the never-shipped `assets/tokens/bestiary/default.webp` get their own token.
 * Rewrites world actors (and their items), world items, placed tokens and the HTML of chat messages. Runs once, on
 * the active GM's client.
 */
import { MODULE_ID } from './constants.js';

const BASE = `modules/${MODULE_ID}/assets/`;
const OLD_ICON = new RegExp(`^${BASE}icons/([a-z-]+)/([a-z0-9-]+)\\.svg$`);
const DEFAULT_TOKEN = `${BASE}tokens/bestiary/default.webp`;
const ART = new RegExp(`^${BASE}art/bestiary/([a-z0-9-]+)\\.webp$`);
export const ART_VERSION = 1;

/** @returns {string|null} the new path for an old placeholder icon, else null */
export function migrateArtPath(path) {
  const m = OLD_ICON.exec(path ?? '');
  if (!m) return null;
  return m[1] === 'bestiary' ? `${BASE}art/bestiary/${m[2]}.webp` : `${BASE}icons/${m[1]}/${m[2]}.webp`;
}

/** @returns {string|null} the creature's own token when `src` is the missing default token */
export function migrateTokenSrc(src, actorImg) {
  if (src !== DEFAULT_TOKEN) return null;
  const m = ART.exec(actorImg ?? '');
  return m ? `${BASE}tokens/bestiary/${m[1]}.webp` : null;
}

/** @returns {string} `html` with every old placeholder icon path replaced */
export function migrateHtml(html) {
  return (html ?? '').replace(new RegExp(`${BASE}icons/[a-z-]+/[a-z0-9-]+\\.svg`, 'g'), p => migrateArtPath(p) ?? p);
}

function itemUpdates(items) {
  return items.map(i => ({ _id: i.id, img: migrateArtPath(i.img) })).filter(u => u.img);
}

export async function migrateArt() {
  if (game.users.activeGM !== game.user) return;
  if ((game.settings.get(MODULE_ID, 'artVersion') ?? 0) >= ART_VERSION) return;
  let n = 0;
  for (const actor of game.actors) {
    const img = migrateArtPath(actor.img) ?? actor.img;
    const tok = migrateTokenSrc(actor.prototypeToken.texture.src, img);
    const upd = {};
    if (img !== actor.img) upd.img = img;
    if (tok) upd['prototypeToken.texture.src'] = tok;
    if (Object.keys(upd).length) { await actor.update(upd); n++; }
    const items = itemUpdates(actor.items);
    if (items.length) { await actor.updateEmbeddedDocuments('Item', items); n += items.length; }
  }
  const items = itemUpdates(game.items);
  if (items.length) { await Item.updateDocuments(items); n += items.length; }
  for (const scene of game.scenes) {
    const toks = [];
    for (const t of scene.tokens) {
      // An unlinked token's ActorDelta can override the actor image and items: update through the synthetic actor.
      if (!t.actorLink && t.delta && t.actor) {
        const dimg = migrateArtPath(t.delta.img);
        if (dimg) { await t.actor.update({ img: dimg }); n++; }
        const ditems = itemUpdates(t.delta.items ?? []);
        if (ditems.length) { await t.actor.updateEmbeddedDocuments('Item', ditems); n += ditems.length; }
      }
      const actorImg = migrateArtPath(t.actor?.img) ?? t.actor?.img;
      const src = migrateTokenSrc(t.texture.src, actorImg);
      if (src) toks.push({ _id: t.id, 'texture.src': src });
    }
    if (toks.length) { await scene.updateEmbeddedDocuments('Token', toks); n += toks.length; }
  }
  const msgs = game.messages.map(m => ({ _id: m.id, content: migrateHtml(m.content) }))
    .filter(u => u.content !== game.messages.get(u._id).content);
  // Batches keep each socket request small on worlds with a long chat history.
  for (let i = 0; i < msgs.length; i += 100) await ChatMessage.updateDocuments(msgs.slice(i, i + 100));
  n += msgs.length;
  await game.settings.set(MODULE_ID, 'artVersion', ART_VERSION);
  if (n) console.log(`${MODULE_ID} | Art migration: updated ${n} documents`);
}
