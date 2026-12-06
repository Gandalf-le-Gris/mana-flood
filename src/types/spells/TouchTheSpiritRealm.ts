import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { Spell } from './Spell';

export class TouchTheSpiritRealm extends Spell {
  name = 'touch-the-spirit-realm';
  colors = ['W'] as Color[];
  pool = {
    'new-benalia': Rarity.BOSS,
  };
  activatedAbility = conversionEffects.fullWhiteConversion;
}
