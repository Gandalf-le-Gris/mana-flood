import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { healingEffects } from '../effects/activated/HealingEffects';
import { Spell } from './Spell';

export class TeferisProtection extends Spell {
  name = 'teferi-s-protection';
  colors = ['W'] as Color[];
  pool = {
    'dominaria': Rarity.RARE,
    'tolaria': Rarity.RARE,
  };
  activatedAbility = healingEffects.fullHeal;
}
