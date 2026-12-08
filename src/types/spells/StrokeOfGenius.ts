import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { craftingEffects } from '../effects/activated/CraftingEffects';
import { Spell } from './Spell';

export class StrokeOfGenius extends Spell {
  name = 'stroke-of-genius';
  colors = ['U'] as Color[];
  pool = {
    'tolaria': Rarity.RARE,
  };
  activatedAbility = craftingEffects.majorSpellCrafting;
}
