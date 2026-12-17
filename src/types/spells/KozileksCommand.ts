import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { proportionateEffects } from '../effects/activated/ProportionateEffects';
import { Spell } from './Spell';

export class KozileksCommand extends Spell {
  name = 'kozilek-s-command';
  colors = [] as Color[];
  pool = {
    'blind-eternities': Rarity.COMMON,
  };
  activatedAbility = proportionateEffects.healColorless;
}
