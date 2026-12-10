import type { BattleContext } from '@/types/BattleContext';
import type { EventParams } from '@/utils/GameUtils';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';

class ConversionConversionEffect extends Effect {
  trigger = EffectTrigger.CONVERSION;
  id = 'team.conversion-conversion'

  effect = async (context: BattleContext, params: EventParams) => {
    if ((params.amount ?? 0) >= 6 && params.color) {
      await context.convertOrbs(2, params.color);
    }
  }
}

export const conversionConversionEffect = new ConversionConversionEffect();
