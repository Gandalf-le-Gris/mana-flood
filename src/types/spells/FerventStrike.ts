import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { damageEffects } from '../effects/activated/DamageEffects';
import { Spell } from './Spell';

export class FerventStrike extends Spell {
  name = 'fervent-strike';
  colors = ['R'] as Color[];
  pool = {
    'shiv': Rarity.COMMON,
  };
  activatedAbility = damageEffects.firebreathingDamage;
}
