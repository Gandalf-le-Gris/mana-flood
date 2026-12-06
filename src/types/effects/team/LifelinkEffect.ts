import type { BattleContext } from '@/types/BattleContext';
import type { EventParams } from '@/utils/GameUtils';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';

class LifelinkEffect extends Effect {
  trigger = EffectTrigger.DAMAGE_DEALT;
  id = 'team.lifelink'

  effect = async (context: BattleContext, params: EventParams) => {
    if (params.color === 'W' && params.amount) {
      await context.healTeam(Math.ceil(params.amount / 10));
    }
  }
}

export const lifelinkEffect = new LifelinkEffect();