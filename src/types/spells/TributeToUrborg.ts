import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { executionEffects } from '../effects/activated/ExecutionEffects';
import { Spell } from './Spell';

export class TributeToUrborg extends Spell {
  name = 'tribute-to-urborg';
  colors = ['B'] as Color[];
  pool = {
    'urborg': Rarity.UNCOMMON,
  };
  activatedAbility = executionEffects.tributeToUrborg;
}
