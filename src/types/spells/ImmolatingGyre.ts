import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { damageEffects } from '../effects/activated/DamageEffects';
import { Spell } from './Spell';

export class ImmolatingGyre extends Spell {
  name = 'immolating-gyre';
  colors = ['R'] as Color[];
  pool = {
    'shiv': Rarity.BOSS,
  };
  activatedAbility = damageEffects.immolatingGyre;
}
