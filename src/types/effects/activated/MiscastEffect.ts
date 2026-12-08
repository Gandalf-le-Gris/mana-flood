import type { BattleContext } from "@/types/BattleContext";
import { ActivatedEffect } from "./ActivatedEffect";
import { OrbUtils } from '@/utils/OrbUtils';

class MiscastEffect extends ActivatedEffect {
  cooldown = 10;
  id = 'miscast';

  async execute(context: BattleContext): Promise<boolean> {
    await context.delayEnemy(Math.floor(OrbUtils.countColor(context.game, 'U') / 6));
    return true;
  }
}

export const miscastEffect = new MiscastEffect();
