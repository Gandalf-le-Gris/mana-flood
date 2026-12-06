import type { BattleContext } from '@/types/BattleContext';
import { ActivatedEffect } from './ActivatedEffect';
import { GameUtils } from '@/utils/GameUtils';

class PrepareEffect extends ActivatedEffect {
  id = 'prepare';
  cooldown = 5;
  async execute(context: BattleContext) {
    context.game.rerolls = Math.min(GameUtils.getMaxRerolls(context.game), context.game.rerolls + 3);
    return true;
  }
}

export const prepareEffect = new PrepareEffect();
