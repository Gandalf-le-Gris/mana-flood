import { enchantments } from "@/types/enchantments/enchantments";
import { Rarity } from "@/types/creatures/Creature";
import { PoolUtils } from "./PoolUtils";
import type { Enchantment } from '@/types/enchantments/Enchantment';
import type { Game } from "@/types/Game";

export class EnchantmentUtils {
  static getRandomEnchantment(plane: string, rarity?: Rarity | number, game?: Game): string {
    return PoolUtils.getRandomItem(enchantments, plane, rarity, game, 'mirari-s-wake');
  }
  
  static getRarity(enchantment: Enchantment): Rarity {
    if (enchantment.token)
      return Rarity.COMMON;
    return Object.values(enchantment.pool).reduce((acc, x) => x > acc ? x : acc, Rarity.BOSS);
  }
}
