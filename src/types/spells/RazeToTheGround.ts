import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { destructionEffects } from '../effects/activated/DestructionEffects';
import { Spell } from './Spell';

export class RazeToTheGround extends Spell {
  name = 'raze-to-the-ground';
  colors = ['R'] as Color[];
  pool = {
    'dominaria': Rarity.COMMON,
  };
  activatedAbility = destructionEffects.majorDestruction;
}
