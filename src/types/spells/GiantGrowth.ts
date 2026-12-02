import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { Spell } from './Spell';

export class GiantGrowth extends Spell {
  name = 'giant-growth';
  colors = ['G'] as Color[];
  pool = {
    any: Rarity.COMMON,
  };
  activatedAbility = conversionEffects.minorSmartConversion;
}
