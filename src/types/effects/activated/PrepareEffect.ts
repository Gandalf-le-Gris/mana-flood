import type { BattleContext } from '@/types/BattleContext';
import { ActivatedEffect } from './ActivatedEffect';
import { GameUtils } from '@/utils/GameUtils';
import type { Game } from '@/types/Game';

class PrepareEffect extends ActivatedEffect {
  id = 'prepare';
  cooldown = 5;
  async execute(context: BattleContext) {
    context.game.rerolls = Math.min(GameUtils.getMaxRerolls(context.game), context.game.rerolls + 3);
    return true;
  }
}

class PrepareHurtEffect extends ActivatedEffect {
  id = 'prepare-hurt';
  cooldown = 5;
  async execute(context: BattleContext) {
    context.game.rerolls = Math.min(GameUtils.getMaxRerolls(context.game), context.game.rerolls + 4);
    await context.damageTeam(50);
    return true;
  }
  condition(game: Game): boolean {
    return game.hp > 50;
  }
}

export const prepareEffect = new PrepareEffect();
export const prepareHurtEffect = new PrepareHurtEffect();
