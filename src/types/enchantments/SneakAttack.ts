import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { sneakAttackEffect } from '../effects/team/SneakAttackEffect';
import { Enchantment } from "./Enchantment";

export class SneakAttack extends Enchantment {
  name = 'sneak-attack';
  colors = ['R'] as Color[];

  pool = {
    'dominaria': Rarity.UNCOMMON,
  }

  teamEffects = [sneakAttackEffect];
}
