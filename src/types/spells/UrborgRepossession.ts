import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { reanimateEffect } from '../effects/activated/ReanimateEffect';
import { Spell } from './Spell';

export class UrborgRepossession extends Spell {
  name = 'urborg-repossession';
  colors = ['B'] as Color[];
  pool = {
    'urborg': Rarity.RARE,
  };
  activatedAbility = reanimateEffect;
}
