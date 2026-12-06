/**
 * Interface themes (docs/PLAN-themes.md). Two client settings, "theme" and "themeStyle", become body classes;
 * styles/themes.css keys every rule on them. "default" adds no class, so today's look is untouched.
 */
import { MODULE_ID } from './constants.js';

export const THEMES = ['default', 'imperial', 'scriptorium', 'legion', 'mosaic', 'tenebrae'];
export const THEME_STYLES = ['colours', 'skin'];

/** @returns {string[]} the classes to add to <body>; an unknown theme (e.g. one removed later) means Default. */
export function themeClasses(theme, style) {
  if (!THEMES.includes(theme) || theme === 'default') return [];
  return ['inv-themed', `inv-theme-${theme}`, ...(style === 'skin' ? ['inv-skin'] : [])];
}

/** Swap the body classes to match this client's settings. */
export function applyTheme() {
  const body = document.body;
  body.classList.remove('inv-themed', 'inv-skin', ...THEMES.map(t => `inv-theme-${t}`));
  body.classList.add(...themeClasses(game.settings.get(MODULE_ID, 'theme'), game.settings.get(MODULE_ID, 'themeStyle')));
}
