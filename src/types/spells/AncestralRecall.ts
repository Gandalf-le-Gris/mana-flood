import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { prepareEffect } from '../effects/activated/PrepareEffect';
import { Spell } from './Spell';

export class AncestralRecall extends Spell {
  name = 'ancestral-recall';
  colors = ['U'] as Color[];
  pool = {
    any: Rarity.COMMON,
  };
  activatedAbility = prepareEffect;
}
