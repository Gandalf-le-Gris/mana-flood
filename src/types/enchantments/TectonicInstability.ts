import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { enhancedDestructionEffect } from '../effects/shared/EnhancedDestructionEffect';
import { Enchantment } from "./Enchantment";

export class TectonicInstability extends Enchantment {
  name = 'tectonic-instability';
  colors = ['R'] as Color[];

  pool = {
    'dominaria': Rarity.RARE,
    'shiv': Rarity.RARE,
  }

  teamEffects = [enhancedDestructionEffect];
}
