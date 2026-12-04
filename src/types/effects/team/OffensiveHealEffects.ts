import type { BattleContext } from '@/types/BattleContext';
import type { EventParams } from '@/utils/GameUtils';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';

class OffensiveHealEffect extends Effect {
  id = 'team.offensive-heal';
  trigger = EffectTrigger.HEAL;
  effect = async (context: BattleContext, { amount }: EventParams) => {
    console.log(amount)
    if (amount)
      await context.damageEnemy(Math.round(amount / 2));
  };
}

class OffensiveOverhealEffect extends Effect {
  id = 'team.offensive-overheal';
  trigger = EffectTrigger.OVERHEAL;
  effect = async (context: BattleContext, { amount }: EventParams) => {
    if (amount)
      await context.damageEnemy(amount);
  };
}

export const offensiveHealEffects = {
  heal: new OffensiveHealEffect(),
  overheal: new OffensiveOverhealEffect(),
};
