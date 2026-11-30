import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { betterCreatureRewardsEffect } from '../effects/team/BetterCreatureRewardsEffect';
import { Enchantment } from "./Enchantment";

export class ParallelLives extends Enchantment {
  name = 'parallel-lives';
  colors = ['G'] as Color[];

  pool = {
    'dominaria': Rarity.RARE,
  }

  teamEffects = [betterCreatureRewardsEffect];
}
