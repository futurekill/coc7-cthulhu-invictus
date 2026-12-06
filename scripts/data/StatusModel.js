/**
 * StatusModel — the Cthulhu Invictus Status system and its data on actors.
 *
 * CoC7 owns the Actor schema, so Invictus data lives in the flag
 * actor.flags['coc7-cthulhu-invictus'].invictus. Every write goes through
 * normalizeInvictusData(), which validates against the InvictusActorData
 * DataModel, and replaces the whole flag object ("==" key) so stale keys go.
 *
 * Deviation from spec 2.2 / 3.1.2 (TypeDataModel on the actor): adding
 * system.invictus would mean replacing CoC7's character model, and CoC7's model
 * drops unknown system keys when this module is disabled (data loss on copy).
 */

const MODULE_ID = 'coc7-cthulhu-invictus';

// ── Status Tier Definitions ─────────────────────────────────────────────────
export const STATUS_TIERS = [
  { min: 0,   max: 0,   label: 'INVICTUS.Status.Tier.Infamy',         socialClass: 'Slave / Criminal',               startingCoinMult: 10,    dailyExpense: 0,         assetsMult: 10 },
  { min: 1,   max: 19,  label: 'INVICTUS.Status.Tier.WorkingPoor',    socialClass: 'Working Poor / Slave',           startingCoinMult: 10,    dailyExpense: 50,        assetsMult: 100 },
  { min: 20,  max: 39,  label: 'INVICTUS.Status.Tier.WorkingClass',   socialClass: 'Working Class / Plebeian',       startingCoinMult: 20,    dailyExpense: 100,       assetsMult: 200 },
  { min: 40,  max: 59,  label: 'INVICTUS.Status.Tier.MiddleClass',    socialClass: 'Middle Class',                   startingCoinMult: 50,    dailyExpense: 500,       assetsMult: 500 },
  { min: 60,  max: 79,  label: 'INVICTUS.Status.Tier.UpperMiddle',    socialClass: 'Upper Middle / Equestrian',      startingCoinMult: 100,   dailyExpense: 1500,      assetsMult: 500 },
  { min: 80,  max: 99,  label: 'INVICTUS.Status.Tier.Senatorial',     socialClass: 'Rich / Senatorial',              startingCoinMult: 100,   dailyExpense: 3500,      assetsMult: 50000 },
  { min: 100, max: 100, label: 'INVICTUS.Status.Tier.Imperial',       socialClass: 'Imperial Domus (NPC only)',      startingCoinMult: 10000, dailyExpense: 1000000,   assetsMult: 50000000 }
];

/**
 * Look up the tier object for a given Status score.
 * @param {number} status - Integer 0–100.
 * @returns {object} The matching tier definition.
 */
export function getTierForStatus(status) {
  const clamped = Math.clamp(Math.round(status), 0, 100);
  return STATUS_TIERS.find(t => clamped >= t.min && clamped <= t.max) ?? STATUS_TIERS[0];
}

// ── Religion / Philosophy Options ───────────────────────────────────────────
export const RELIGIONS = [
  'INVICTUS.Religion.TraditionalRoman',
  'INVICTUS.Religion.ImperialCult',
  'INVICTUS.Religion.Isis',
  'INVICTUS.Religion.Mithras',
  'INVICTUS.Religion.Cybele',
  'INVICTUS.Religion.Bacchus',
  'INVICTUS.Religion.CelticDruidism',
  'INVICTUS.Religion.GermanicPaganism',
  'INVICTUS.Religion.Judaism',
  'INVICTUS.Religion.EarlyChristianity',
  'INVICTUS.Religion.Zoroastrianism',
  'INVICTUS.Religion.EgyptianPantheon',
  'INVICTUS.Religion.Epicureanism',
  'INVICTUS.Religion.Stoicism',
  'INVICTUS.Religion.Cynicism',
  'INVICTUS.Religion.Neoplatonism',
  'INVICTUS.Religion.Pythagoreanism',
  'INVICTUS.Religion.Other'
];

// ── DataModel Schema ────────────────────────────────────────────────────────

const { SchemaField, NumberField, StringField, BooleanField } = foundry.data.fields;

export class InvictusActorData extends foundry.abstract.DataModel {

  /** @override */
  static defineSchema() {
    return {
      // Core Status field (0–100 integer)
      status: new NumberField({
        required: true,
        nullable: false,
        integer: true,
        min: 0,
        max: 100,
        initial: 0,
        label: 'INVICTUS.Status.Label'
      }),

      // Infamy flag — some occupations carry social stigma even at non-zero Status
      infamy: new BooleanField({
        required: true,
        initial: false,
        label: 'INVICTUS.Status.Infamy'
      }),

      // Faith & Luck optional rule fields
      faith: new SchemaField({
        current: new NumberField({
          required: true,
          nullable: false,
          integer: true,
          min: 0,
          initial: 0,
          label: 'INVICTUS.Faith.Current'
        }),
        max: new NumberField({
          required: true,
          nullable: false,
          integer: true,
          min: 0,
          initial: 0,
          label: 'INVICTUS.Faith.Max'
        })
      }),

      // Religion or philosophical school
      religion: new StringField({
        required: true,
        blank: true,
        initial: '',
        label: 'INVICTUS.Religion.Label'
      }),

      // Roman Name (three-part: praenomen, nomen, cognomen)
      romanName: new SchemaField({
        praenomen: new StringField({ required: true, blank: true, initial: '' }),
        nomen:     new StringField({ required: true, blank: true, initial: '' }),
        cognomen:  new StringField({ required: true, blank: true, initial: '' })
      })
    };
  }
}

// ── Helper: Derive Wealth Values ────────────────────────────────────────────

/**
 * Compute all derived wealth values for a given Status score.
 * @param {number} status - The raw Status score (0–100).
 * @returns {object} Derived wealth data.
 */
export function deriveWealth(status) {
  const tier = getTierForStatus(status);
  const clamped = Math.clamp(Math.round(status), 0, 100);
  return {
    tier,
    socialClassLabel: tier.label,
    socialClass: tier.socialClass,
    startingCoin: clamped * tier.startingCoinMult,
    dailyExpense: tier.dailyExpense,
    assets: clamped * tier.assetsMult
  };
}

// ── Flag Accessors ──────────────────────────────────────────────────────────

/**
 * Merge a partial Invictus object over the current one, coerce and clamp the
 * values, and validate the result against InvictusActorData.
 * Unknown keys are dropped. Throws if the result is invalid.
 * @param {object} [partial]  Changed fields (may be nested, e.g. {faith: {current: 2}}).
 * @param {object|null} [current]  The stored flag object, if any.
 * @returns {object} A complete, valid Invictus data object.
 */
export function normalizeInvictusData(partial = {}, current = null) {
  const opts = { insertKeys: false, insertValues: false, inplace: false };
  const defaults = new InvictusActorData().toObject();
  // mergeObject lets a stored null or scalar replace a nested object: put the defaults back.
  const repair = (d) => {
    for (const k of ['faith', 'romanName']) {
      if (foundry.utils.getType(d[k]) !== 'Object') d[k] = foundry.utils.deepClone(defaults[k]);
    }
    return d;
  };
  let data = repair(foundry.utils.mergeObject(defaults, current ?? {}, opts));
  data = repair(foundry.utils.mergeObject(data, partial ?? {}, opts));
  const toInt = (v, min, max = Infinity) => Math.clamp(Math.round(Number(v) || 0), min, max);
  data.status = toInt(data.status, 0, 100);
  data.infamy = Boolean(data.infamy);
  data.faith.current = toInt(data.faith.current, 0);
  data.faith.max = toInt(data.faith.max, 0);
  data.religion = String(data.religion ?? '');
  for (const k of ['praenomen', 'nomen', 'cognomen']) data.romanName[k] = String(data.romanName[k] ?? '').trim();
  return new InvictusActorData(data).toObject();
}

/**
 * Retrieve the Invictus data object from an actor's flags.
 * Returns a plain object (not a DataModel instance), or null if never set.
 * @param {Actor} actor
 * @returns {object|null}
 */
export function getInvictusData(actor) {
  return actor.getFlag(MODULE_ID, 'invictus') ?? null;
}

/**
 * Write Invictus data: merges `partial` over the stored data, validates it,
 * and replaces the whole flag object.
 * @param {Actor} actor
 * @param {object} partial - Changed fields.
 * @returns {Promise<Actor>}
 */
export async function setInvictusData(actor, partial) {
  const data = normalizeInvictusData(partial, getInvictusData(actor));
  return actor.update({ [`flags.${MODULE_ID}.==invictus`]: data });
}

/**
 * Initialise default Invictus data on a new actor that has none.
 * @param {Actor} actor
 * @returns {Promise<Actor>}
 */
export async function initInvictusData(actor) {
  if (getInvictusData(actor)) return actor;
  return setInvictusData(actor, {});
}
