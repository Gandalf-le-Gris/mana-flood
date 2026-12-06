import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { executionEffects } from '../effects/activated/ExecutionEffects';
import { Spell } from './Spell';

export class PrismaticEnding extends Spell {
  name = 'prismatic-ending';
  colors = ['W'] as Color[];
  pool = {
    'new-benalia': Rarity.RARE,
  };
  activatedAbility = executionEffects.prismaticEnding;
}
