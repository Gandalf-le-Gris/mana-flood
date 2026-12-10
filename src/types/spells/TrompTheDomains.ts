import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { damageEffects } from '../effects/activated/DamageEffects';
import { Spell } from './Spell';

export class TrompTheDomains extends Spell {
  name = 'tromp-the-domains';
  colors = ['G'] as Color[];
  pool = {
    'llanowar': Rarity.COMMON,
  };
  activatedAbility = damageEffects.domainDamage;
}
