import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { prepareHurtEffect } from '../effects/activated/PrepareEffect';
import { Spell } from './Spell';

export class DarkBargain extends Spell {
  name = 'dark-bargain';
  colors = ['B'] as Color[];
  pool = {
    'urborg': Rarity.COMMON,
  };
  activatedAbility = prepareHurtEffect;
}
