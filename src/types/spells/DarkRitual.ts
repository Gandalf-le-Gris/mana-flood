import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { destructionEffects } from '../effects/activated/DestructionEffects';
import { Spell } from './Spell';

export class DarkRitual extends Spell {
  name = 'dark-ritual';
  colors = ['B'] as Color[];
  pool = {
    any: Rarity.COMMON,
  };
  activatedAbility = destructionEffects.destruction;
}
