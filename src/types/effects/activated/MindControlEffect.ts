import type { BattleContext } from "@/types/BattleContext";
import { buildCreature } from '@/types/creatures/creatures';
import { CreatureUtils } from '@/utils/CreatureUtils';
import { ActivatedEffect } from "./ActivatedEffect";

class MindControlEffect extends ActivatedEffect {
  cooldown = 10;
  id = 'mind-control';

  async execute(context: BattleContext): Promise<boolean> {
    for (let i = context.game.currentEnemies.length; i >= 0; i--) {
      if (context.game.currentEnemies[i]) {
        await context.damageEnemy(CreatureUtils.getEnemyDamage(buildCreature(context.game.currentEnemies[i]), context.game), 'C', i);
      }
    }
    return true;
  }
}

export const mindControlEffect = new MindControlEffect();
