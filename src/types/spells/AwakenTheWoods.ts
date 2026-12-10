import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { Spell } from './Spell';

export class AwakenTheWoods extends Spell {
  name = 'awaken-the-woods';
  colors = ['G'] as Color[];
  pool = {
    'llanowar': Rarity.BOSS,
  };
  activatedAbility = conversionEffects.awakenTheWoods;
}
