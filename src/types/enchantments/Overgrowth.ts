import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { enhancedConversionEffect } from '../effects/shared/EnhancedConversionEffect';
import { conversionConversionEffect } from '../effects/team/ConversionConversionEffect';
import { Enchantment } from "./Enchantment";

export class Overgrowth extends Enchantment {
  name = 'overgrowth';
  colors = ['G'] as Color[];

  pool = {
    'llanowar': Rarity.BOSS,
  }

  teamEffects = [enhancedConversionEffect, conversionConversionEffect];
}
