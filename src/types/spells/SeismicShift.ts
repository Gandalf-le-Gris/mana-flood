import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { destructionEffects } from '../effects/activated/DestructionEffects';
import { Spell } from './Spell';

export class SeismicShift extends Spell {
  name = 'seismic-shift';
  colors = ['R'] as Color[];
  pool = {
    'shiv': Rarity.RARE,
  };
  activatedAbility = destructionEffects.seismicShift;
}
