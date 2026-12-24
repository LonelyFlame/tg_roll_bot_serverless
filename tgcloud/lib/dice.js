import { DiceRoll } from './vendor/rpg-dice-roller.js';

import { D20 } from './config/images.js';
import { FORMULA_ERROR, IMAGE_LINK_TEMPLATE } from './templates.js';

const regexp = /\{(\w+)\}/g;

export const template = (str, params) => str.replace(regexp, (_, key) => String(params[key] || ''));

export const getMessageText = (formula, isD20 = false) => {
  let roll;
  try {
    roll = new DiceRoll(formula);
  } catch {
    return template(FORMULA_ERROR, { formula });
  }

  let imageLinkTemplate = '';
  const imageLink = D20[roll.total - 1];
  if (isD20 && imageLink) {
    imageLinkTemplate = template(IMAGE_LINK_TEMPLATE, { imageLink });
  }

  return `${imageLinkTemplate}\`${roll.output}\``;
};
