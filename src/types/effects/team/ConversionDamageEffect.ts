import type { BattleContext } from '@/types/BattleContext';
import type { EventParams } from '@/utils/GameUtils';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';

class ConversionDamageEffect extends Effect {
  trigger = EffectTrigger.CONVERSION;
  id = 'team.conversion-damage'

  effect = async (context: BattleContext, params: EventParams) => {
    await context.damageAllEnemies(Math.round((params.amount ?? 0) * 3));
  }
}

export const conversionDamageEffect = new ConversionDamageEffect();