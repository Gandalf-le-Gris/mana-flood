import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { healingEffects } from '../effects/activated/HealingEffects';
import { Spell } from './Spell';

export class HealingSalve extends Spell {
  name = 'healing-salve';
  colors = ['W'] as Color[];
  pool = {
    any: Rarity.COMMON,
  };
  activatedAbility = healingEffects.healing;
}
