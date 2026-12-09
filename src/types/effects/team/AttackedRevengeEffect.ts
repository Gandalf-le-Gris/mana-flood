import type { BattleContext } from '@/types/BattleContext';
import type { EventParams } from '@/utils/GameUtils';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';

class AttackedRevengeEffect extends Effect {
  trigger = EffectTrigger.ATTACKED;

  id = 'team.attacked-revenge';

  effect = async (context: BattleContext, { sourceIndex, amount }: EventParams) => {
    if (amount) {
      await context.damageEnemy(Math.round(amount / 2), 'C', sourceIndex);
    }
  }
}
export const attackedRevengeEffect = new AttackedRevengeEffect();
