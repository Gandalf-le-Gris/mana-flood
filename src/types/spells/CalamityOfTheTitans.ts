import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { destructionEffects } from '../effects/activated/DestructionEffects';
import { Spell } from './Spell';

export class CalamityOfTheTitans extends Spell {
  name = 'calamity-of-the-titans';
  colors = [] as Color[];
  pool = {
    'blind-eternities': Rarity.UNCOMMON,
  };
  activatedAbility = destructionEffects.fullColorlessDestruction;
}
