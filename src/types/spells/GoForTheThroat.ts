import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { executionEffects } from '../effects/activated/ExecutionEffects';
import { Spell } from './Spell';

export class GoForTheThroat extends Spell {
  name = 'go-for-the-throat';
  colors = ['B'] as Color[];
  pool = {
    'dominaria': Rarity.UNCOMMON,
  };
  activatedAbility = executionEffects.murder;
}
