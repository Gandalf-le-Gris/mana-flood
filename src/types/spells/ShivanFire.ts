import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { damageEffects } from '../effects/activated/DamageEffects';
import { Spell } from './Spell';

export class ShivanFire extends Spell {
  name = 'shivan-fire';
  colors = ['R'] as Color[];
  pool = {
    'shiv': Rarity.UNCOMMON,
  };
  activatedAbility = damageEffects.majorDamage;
}
