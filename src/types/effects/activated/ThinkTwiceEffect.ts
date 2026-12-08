import type { BattleContext } from '@/types/BattleContext';
import { ActivatedEffect } from './ActivatedEffect';
import { GameUtils } from '@/utils/GameUtils';

class ThinkTwiceEffect extends ActivatedEffect {
  id = 'think-twice';
  cooldown = 10;
  async execute(context: BattleContext) {
    context.game.rerolls = Math.min(GameUtils.getMaxRerolls(context.game), context.game.rerolls + 1);
    const index = context.game.spells.findIndex(s => !s);
    if (index >= 0) {
      context.game.spells[index] = 'think-twice-token';
    }
    return true;
  }
}

class IdeaEffect extends ActivatedEffect {
  id = 'idea';
  cooldown = 4;
  async execute(context: BattleContext) {
    context.game.rerolls = Math.min(GameUtils.getMaxRerolls(context.game), context.game.rerolls + 1);
    return true;
  }
}

export const thinkTwiceEffects = {
  thinkTwice: new ThinkTwiceEffect(),
  idea: new IdeaEffect(),
};
