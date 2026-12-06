/**
 * Cthulhu Invictus — Foundry VTT Module (coc7-cthulhu-invictus)
 *
 * Main entry point. Registers hooks, settings, data models, and sheet
 * extensions that bring the Cthulhu Invictus setting to the CoC7 system.
 *
 * Architecture: CoC7 (base) → coc7-cthulhu-invictus (Module 1)
 * Target: Foundry VTT V13
 */

import { MODULE_ID } from './constants.js';
export { MODULE_ID };

import { registerSettings } from './settings.js';
import { applyTheme } from './theme.js';
import { registerDice } from './dice.js';
import { migrateArt } from './migrate-art.js';
import { createInvictusSheetClass, TAB_TEMPLATE } from './sheets/InvictusCharacterSheet.js';
import { initInvictusData, getInvictusData } from './data/StatusModel.js';
import * as infection from './optional-rules/infection.js';
import * as illOmens from './optional-rules/ill-omens.js';
import * as faithAndLuck from './optional-rules/faith-and-luck.js';
import * as augury from './optional-rules/augury.js';

const { registerInfectionHooks } = infection;
const { registerIllOmensHooks } = illOmens;
const { registerFaithAndLuckHooks } = faithAndLuck;
const { registerAuguryHooks } = augury;

// Dice So Nice colour sets (only fires when Dice So Nice is active).
Hooks.once('diceSoNiceReady', dice3d => registerDice(dice3d));

/** CoC7's default investigator sheet, which the Invictus sheet extends. */
const COC7_SHEET_KEY = 'CoC7.CoC7ModelsActorCharacterSheetV3';

// ═══════════════════════════════════════════════════════════════════════════
//  INIT — fires during Game#initialize, before the world is ready
// ═══════════════════════════════════════════════════════════════════════════
Hooks.once('init', () => {
  console.log(`${MODULE_ID} | Initialising Cthulhu Invictus module`);

  // ── Add body class for CSS theming ──────────────────────────────────────
  document.body.classList.add('coc7-cthulhu-invictus-active');

  // Register world-scope settings (optional rules, currency display, etc.)
  registerSettings();
  applyTheme();

  foundry.applications.handlebars.loadTemplates([TAB_TEMPLATE]);

  // ── Custom Handlebars Helpers ───────────────────────────────────────
  Handlebars.registerHelper('invictusLocalize', (key) => {
    return game.i18n.localize(key);
  });

  Handlebars.registerHelper('invictusFormatCoin', (amount, unit) => {
    if (typeof amount === 'string' && amount) return `${amount} ${unit}`; // a roll, e.g. "1D6"
    if (typeof amount !== 'number') return '—';
    const formatted = amount.toLocaleString();
    return `${formatted} ${unit}`;
  });

  Handlebars.registerHelper('invictusEq', (a, b) => a === b);

  console.log(`${MODULE_ID} | Settings registered, templates loaded`);
});

// ═══════════════════════════════════════════════════════════════════════════
//  READY — fires after all systems and modules have finished initialising
// ═══════════════════════════════════════════════════════════════════════════
Hooks.once('ready', () => {
  console.log(`${MODULE_ID} | Module ready`);

  // Verify CoC7 system is active
  if (game.system.id !== 'CoC7') {
    ui.notifications.error(
      game.i18n.localize('INVICTUS.Error.RequiresCoC7')
    );
    return;
  }

  console.log(`${MODULE_ID} | CoC7 system detected — Cthulhu Invictus is active`);

  // ── Register the Invictus sheet ──────────────────────────────────────────
  // Not earlier: CONFIG.Actor.sheetClasses is filled after `setup`, just before `ready`.
  const base = CONFIG.Actor.sheetClasses.character?.[COC7_SHEET_KEY]?.cls;
  if (base) {
    foundry.applications.apps.DocumentSheetConfig.registerSheet(Actor, MODULE_ID, createInvictusSheetClass(base), {
      types: ['character'],
      makeDefault: true,
      label: 'INVICTUS.Sheet.Label'
    });
    console.log(`${MODULE_ID} | Registered the Invictus character sheet (extends ${COC7_SHEET_KEY})`);
  } else {
    console.error(`${MODULE_ID} | ${COC7_SHEET_KEY} not found; the Invictus sheet is not available`);
    if (game.user.isGM) ui.notifications.error(game.i18n.format('INVICTUS.Error.SheetNotFound', { sheet: COC7_SHEET_KEY }));
  }

  // ── Point old placeholder icons in this world at the new art (once, GM only) ──
  migrateArt().catch(e => console.error(`${MODULE_ID} | Art migration failed:`, e));

  // ── Register Optional Rule Hooks ────────────────────────────────────
  // Each registration function checks its own setting before activating
  try { registerInfectionHooks(); } catch (e) {
    console.error(`${MODULE_ID} | Failed to register Infection hooks:`, e);
  }
  try { registerIllOmensHooks(); } catch (e) {
    console.error(`${MODULE_ID} | Failed to register Ill Omens hooks:`, e);
  }
  try { registerFaithAndLuckHooks(); } catch (e) {
    console.error(`${MODULE_ID} | Failed to register Faith & Luck hooks:`, e);
  }
  try { registerAuguryHooks(); } catch (e) {
    console.error(`${MODULE_ID} | Failed to register Augury hooks:`, e);
  }

  // ── Expose public API for macros and external modules ───────────────
  game.modules.get(MODULE_ID).api = {
    treatInfection: infection.treatInfection,
    resolveInfectionTreatment: infection.resolveInfectionTreatment,
    consultOmens: illOmens.consultOmens,
    clearOmenEffect: illOmens.clearOmenEffect,
    spendFaith: faithAndLuck.spendFaith,
    recoverFaith: faithAndLuck.recoverFaith,
    performAugury: augury.performAugury,
    getInvictusData,
    AUGURY_TYPES: augury.AUGURY_TYPES,
    OMEN_RESULTS: illOmens.OMEN_RESULTS,
    INFECTION_STAGES: infection.INFECTION_STAGES
  };
});

// ═══════════════════════════════════════════════════════════════════════════
//  ACTOR CREATION — initialise Invictus data on new characters
// ═══════════════════════════════════════════════════════════════════════════
Hooks.on('createActor', async (actor, options, userId) => {
  if (actor.type !== 'character') return;
  if (game.userId !== userId) return;
  await initInvictusData(actor);
});

// ═══════════════════════════════════════════════════════════════════════════
//  SETTING CHANGE HOOK — react to optional rule toggles
// ═══════════════════════════════════════════════════════════════════════════
Hooks.on(`${MODULE_ID}.settingChanged`, (key, value) => {
  console.log(`${MODULE_ID} | Setting changed: ${key} = ${value}`);

  // Re-register hooks when optional rules are toggled on
  if (value === true) {
    const hookMap = {
      optionalInfection: registerInfectionHooks,
      optionalIllOmens: registerIllOmensHooks,
      optionalFaithAndLuck: registerFaithAndLuckHooks,
      optionalAugury: registerAuguryHooks
    };
    const fn = hookMap[key];
    if (fn) try { fn(); } catch (e) { /* may already be registered */ }
  }

  // Re-render open character sheets (world, token and compendium actors) so the Invictus tab reflects the change
  for (const app of foundry.applications.instances.values()) {
    if (app.rendered && app.document instanceof Actor && app.document.type === 'character') app.render();
  }
});
