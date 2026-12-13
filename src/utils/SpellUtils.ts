import type { Rarity } from "@/types/creatures/Creature";
import { spells } from '@/types/spells/spells';
import { PoolUtils } from "./PoolUtils";
import type { Game } from "@/types/Game";

export class SpellUtils {
  static getRandomSpell(plane: string, rarity?: Rarity | number, game?: Game): string {
    return PoolUtils.getRandomItem(spells, plane, rarity, game, 'lightning-bolt');
  }
}
