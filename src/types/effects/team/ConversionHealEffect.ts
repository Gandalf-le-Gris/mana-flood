import type { BattleContext } from '@/types/BattleContext';
import type { EventParams } from '@/utils/GameUtils';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';

class ConversionHealEffect extends Effect {
  trigger = EffectTrigger.CONVERSION;
  id = 'team.conversion-heal'

  effect = async (context: BattleContext, params: EventParams) => {
    await context.healTeam(Math.round((params.amount ?? 0) * 2));
  }
}

export const conversionHealEffect = new ConversionHealEffect();