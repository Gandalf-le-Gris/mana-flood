import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { proportionateEffects } from '../effects/activated/ProportionateEffects';
import { Spell } from './Spell';

export class BlessedLight extends Spell {
  name = 'blessed-light';
  colors = ['W'] as Color[];
  pool = {
    'new-benalia': Rarity.UNCOMMON,
  };
  activatedAbility = proportionateEffects.damageWhite;
}
