import type { BattleContext } from '@/types/BattleContext';
import { Rarity } from '@/types/creatures/Creature';
import { buildCreature } from '@/types/creatures/creatures';
import { ActivatedEffect } from './ActivatedEffect';

class DesecrateRealityEffect extends ActivatedEffect {
  id = 'desecrate-reality';
  cooldown = 20;
  async execute(context: BattleContext) {
    await context.executeEnemy(Rarity.RARE);
    await context.destroyOrbs(5, 'C');
    await context.convertOrbs(5, 'C');
    for (let i = 0; i < context.game.team.length; i++) {
      const creature = context.game.team[i] ? buildCreature(context.game.team[i]!) : null;
      if (!creature?.colors.length && context.game.cooldowns[i]) {
        await context.rechargeCreature(i, 2);
      }
    }
    return true;
  }
}

export const desecrateRealityEffect = new DesecrateRealityEffect();
