import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { betterEnchantmentRewardsEffect } from '../effects/team/BetterEnchantmentRewardsEffect';
import { Enchantment } from "./Enchantment";

export class EnchantresssPresence extends Enchantment {
  name = 'enchantress-s-presence';
  colors = ['G'] as Color[];

  pool = {
    'llanowar': Rarity.RARE,
  }

  teamEffects = [betterEnchantmentRewardsEffect];
}
