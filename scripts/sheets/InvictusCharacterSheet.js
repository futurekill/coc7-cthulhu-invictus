/**
 * InvictusCharacterSheet — CoC7's investigator sheet (V3, ApplicationV2) plus
 * an "Invictus" tab with Roman name, Status and wealth, religion and Faith.
 *
 * CoC7 does not export its sheet classes, so the subclass is built at `ready`
 * from the registered class (see main.js).
 *
 * Extension points used (all ApplicationV2 / HandlebarsApplicationMixin):
 *  - _prepareContext: add the tab to CoC7's `context.tabs` (which feeds its tab nav).
 *  - _renderHTML: append the tab <section> into the body part's `.sheet-body`
 *    before the part reaches the DOM, so every body render rebuilds it.
 *  - _prepareSubmitData: validate Invictus fields on CoC7's form submit.
 */

import { MODULE_ID } from '../constants.js';
import { getInvictusData, normalizeInvictusData, deriveWealth, RELIGIONS } from '../data/StatusModel.js';
import { getSetting } from '../settings.js';

export const TAB_TEMPLATE = `modules/${MODULE_ID}/templates/sheets/invictus-character.hbs`;
const TAB_ID = 'invictus';

/**
 * Build the Invictus sheet class on top of CoC7's investigator sheet.
 * @param {typeof foundry.applications.api.DocumentSheetV2} Base - CoC7ModelsActorCharacterSheetV3.
 * @returns {typeof Base}
 */
export function createInvictusSheetClass(Base) {
  return class InvictusCharacterSheet extends Base {
    static PARTS = (() => {
      const parts = foundry.utils.deepClone(Base.PARTS);
      if (parts.body) parts.body.scrollable = [...(parts.body.scrollable ?? []), `section.tab.${TAB_ID}`];
      return parts;
    })();

    get title() {
      return `[Invictus] ${super.title}`;
    }

    /** @override */
    async _prepareContext(options) {
      // CoC7's getTabs() resets the active tab to "skills" when it is not one of its own tabs.
      const wanted = this.tabGroups.primary;
      const context = await super._prepareContext(options);
      context.invictusTab = buildTabContext(this.document, this.isEditable);
      if (context.tabs) {
        context.tabs[TAB_ID] = {
          id: TAB_ID, group: 'primary', cssClass: `tab ${TAB_ID} small-ribbon`,
          icon: 'game-icon game-icon-centurion-helmet', label: '', tooltip: 'INVICTUS.Tab.Label'
        };
        if (wanted === TAB_ID) this.tabGroups.primary = TAB_ID;
        for (const tab of Object.values(context.tabs)) {
          tab.cssClass = (tab.cssClass ?? '').replace(/\s*\bactive\b/g, '')
            + (this.tabGroups.primary === tab.id ? ' active' : '');
        }
      }
      return context;
    }

    /** @override */
    async _renderHTML(context, options) {
      const parts = await super._renderHTML(context, options);
      const body = parts.body?.querySelector('.sheet-body');
      const tab = context.tabs?.[TAB_ID];
      if (body && tab) {
        const section = document.createElement('section');
        section.className = tab.cssClass;
        section.dataset.group = 'primary';
        section.dataset.tab = TAB_ID;
        section.innerHTML = await foundry.applications.handlebars.renderTemplate(TAB_TEMPLATE, context.invictusTab);
        body.append(section);
      }
      return parts;
    }

    /** @override */
    _prepareSubmitData(event, form, formData, updateData) {
      const submitData = super._prepareSubmitData(event, form, formData, updateData);
      const moduleFlags = submitData.flags?.[MODULE_ID];
      if (moduleFlags?.invictus) {
        moduleFlags['==invictus'] = normalizeInvictusData(moduleFlags.invictus, getInvictusData(this.document));
        delete moduleFlags.invictus;
      }
      return submitData;
    }
  };
}

/**
 * Template data for the Invictus tab.
 * @param {Actor} actor
 * @param {boolean} isEditable
 */
function buildTabContext(actor, isEditable) {
  const invictus = normalizeInvictusData({}, getInvictusData(actor));
  // Status / Infamy is CoC7's credit-rating skill (book p. 48); the flag is only a fallback for actors without it.
  const statusSkill = actor.creditRatingSkill;
  const status = statusSkill ? Math.clamp(Math.round(Number(statusSkill.system.value) || 0), 0, 100) : invictus.status;
  const wealth = deriveWealth(status);
  return {
    invictus,
    status,
    statusFromSkill: !!statusSkill,
    wealth,
    flagPath: `flags.${MODULE_ID}.invictus`,
    currencyUnit: getSetting('currencyUnit') ?? 'sestertii',
    faithEnabled: getSetting('optionalFaithAndLuck'),
    infectionEnabled: getSetting('optionalInfection'),
    omensEnabled: getSetting('optionalIllOmens'),
    religions: RELIGIONS.map(key => ({ key, label: game.i18n.localize(key), selected: invictus.religion === key })),
    tierLabel: game.i18n.localize(wealth.socialClassLabel),
    isEditable
  };
}
