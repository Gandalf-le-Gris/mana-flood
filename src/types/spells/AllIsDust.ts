import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { executionEffects } from '../effects/activated/ExecutionEffects';
import { Spell } from './Spell';

export class AllIsDust extends Spell {
  name = 'all-is-dust';
  colors = [] as Color[];
  pool = {
    'blind-eternities': Rarity.RARE,
  };
  activatedAbility = executionEffects.allIsDust;
}
