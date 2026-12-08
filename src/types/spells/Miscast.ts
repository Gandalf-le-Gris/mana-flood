import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { miscastEffect } from '../effects/activated/MiscastEffect';
import { Spell } from './Spell';

export class Miscast extends Spell {
  name = 'miscast';
  colors = ['U'] as Color[];
  pool = {
    'tolaria': Rarity.COMMON,
  };
  activatedAbility = miscastEffect;
}
