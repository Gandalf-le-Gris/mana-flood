import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { Spell } from './Spell';

export class JointExploration extends Spell {
  name = 'joint-exploration';
  colors = ['G', 'U'] as Color[];
  pool = {
    'tolaria': Rarity.UNCOMMON,
    'llanowar': Rarity.UNCOMMON,
  };
  activatedAbility = conversionEffects.smartConversion;
}
