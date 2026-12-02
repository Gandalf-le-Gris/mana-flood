import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { Spell } from './Spell';

export class NaturesLore extends Spell {
  name = 'nature-s-lore';
  colors = ['G'] as Color[];
  pool = {
    'dominaria': Rarity.UNCOMMON,
    'llanowar': Rarity.UNCOMMON,
  };
  activatedAbility = conversionEffects.majorGreenConversion;
}
