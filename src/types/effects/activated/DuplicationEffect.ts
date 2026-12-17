import type { BattleContext } from '@/types/BattleContext';
import { ActivatedEffect } from './ActivatedEffect';
import { GameUtils, type EventParams } from '@/utils/GameUtils';

class DuplicationEffect extends ActivatedEffect {
  cooldown = 15;
  id = 'duplication';

  async execute(context: BattleContext, { sourceIndex }: EventParams): Promise<boolean> {
    if (
      !sourceIndex
      || context.game.team.filter(c => c === context.game.team[sourceIndex]).length > 1
    ) {
      return false;
    }
    context.game.team[sourceIndex - 1] = context.game.team[sourceIndex];
    context.game.cooldowns[sourceIndex - 1] = 0;
    context.game.hp = Math.min(GameUtils.getTotalHp(context.game), context.game.hp);
    return true;
  }
}

export const duplicationEffect = new DuplicationEffect();
