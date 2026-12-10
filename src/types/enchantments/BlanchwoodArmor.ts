import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { increasedHpEffect } from '../effects/team/IncreasedHpEffect';
import { Enchantment } from "./Enchantment";

export class BlanchwoodArmor extends Enchantment {
  name = 'blanchwood-armor';
  colors = ['G'] as Color[];

  pool = {
    'llanowar': Rarity.UNCOMMON,
  }

  teamEffects = [increasedHpEffect];
}
