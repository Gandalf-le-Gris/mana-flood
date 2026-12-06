import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { proportionateEffects } from '../effects/activated/ProportionateEffects';
import { Spell } from './Spell';

export class AdamantWill extends Spell {
  name = 'adamant-will';
  colors = ['W'] as Color[];
  pool = {
    'new-benalia': Rarity.COMMON,
  };
  activatedAbility = proportionateEffects.healWhite;
}
