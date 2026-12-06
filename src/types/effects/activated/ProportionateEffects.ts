import type { BattleContext } from '@/types/BattleContext';
import { ActivatedEffect } from './ActivatedEffect';
import { OrbUtils } from '@/utils/OrbUtils';
import { getColorName, type ExtendedColor } from '@/types/Color';

class ProportionateHealEffect extends ActivatedEffect {
  cooldown = 6;
  color: ExtendedColor;

  constructor(color: ExtendedColor) {
    super();
    this.color = color;
    this.id = `proportionate-heal-${getColorName(color)}`;
  }

  async execute(context: BattleContext) {
    await context.healTeam(20 * OrbUtils.countColor(context.game, this.color));
    return true;
  }
}

class ProportionateDamageEffect extends ActivatedEffect {
  cooldown = 7;
  color: ExtendedColor;

  constructor(color: ExtendedColor) {
    super();
    this.color = color;
    this.id = `proportionate-damage-${getColorName(color)}`;
  }

  async execute(context: BattleContext) {
    await context.damageEnemy(15 * OrbUtils.countColor(context.game, this.color));
    return true;
  }
}

export const proportionateEffects = {
  healWhite: new ProportionateHealEffect('W'),
  healBlue: new ProportionateHealEffect('U'),
  healBlack: new ProportionateHealEffect('B'),
  healRed: new ProportionateHealEffect('R'),
  healGreen: new ProportionateHealEffect('G'),
  healColorless: new ProportionateHealEffect('C'),
  damageWhite: new ProportionateDamageEffect('W'),
  damageBlue: new ProportionateDamageEffect('U'),
  damageBlack: new ProportionateDamageEffect('B'),
  damageRed: new ProportionateDamageEffect('R'),
  damageGreen: new ProportionateDamageEffect('G'),
  damageColorless: new ProportionateDamageEffect('C'),
};
