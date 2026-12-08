import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { craftingEffects } from '../effects/activated/CraftingEffects';
import { Spell } from './Spell';

export class FranticSearch extends Spell {
  name = 'frantic-search';
  colors = ['U'] as Color[];
  pool = {
    'tolaria': Rarity.UNCOMMON,
  };
  activatedAbility = craftingEffects.franticSearch;
}
