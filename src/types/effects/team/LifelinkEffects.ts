import type { BattleContext } from '@/types/BattleContext';
import type { EventParams } from '@/utils/GameUtils';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';
import { getColorName, type ExtendedColor } from '@/types/Color';

class LifelinkEffect extends Effect {
  trigger = EffectTrigger.DAMAGE_DEALT;
  id = 'team.lifelink';
  readonly color: ExtendedColor;

  constructor(color: ExtendedColor) {
    super();
    this.id = `team.lifelink-${getColorName(color)}`;
    this.color = color;
  }

  effect = async (context: BattleContext, params: EventParams) => {
    if (params.color === this.color && params.amount) {
      await context.healTeam(Math.ceil(params.amount / 10));
    }
  }
}

export const lifelinkEffects = {
  white: new LifelinkEffect('W'),
  blue: new LifelinkEffect('U'),
  black: new LifelinkEffect('B'),
  red: new LifelinkEffect('R'),
  green: new LifelinkEffect('G'),
};
