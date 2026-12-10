import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { executionEffects } from '../effects/activated/ExecutionEffects';
import { Spell } from './Spell';

export class ElvishFury extends Spell {
  name = 'elvish-fury';
  colors = ['G'] as Color[];
  pool = {
    'llanowar': Rarity.RARE,
  };
  activatedAbility = executionEffects.elvishFury;
}
