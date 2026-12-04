import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { annihilateEffect } from '../effects/activated/AnnihilateEffect';
import { Spell } from './Spell';

export class Decimate extends Spell {
  name = 'decimate';
  colors = ['R', 'G'] as Color[];
  pool = {
    'dominaria': Rarity.UNCOMMON,
  };
  activatedAbility = annihilateEffect;
}
