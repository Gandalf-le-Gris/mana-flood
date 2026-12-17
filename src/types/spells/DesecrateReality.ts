import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { desecrateRealityEffect } from '../effects/activated/DesecrateRealityEffect';
import { Spell } from './Spell';

export class DesecrateReality extends Spell {
  name = 'desecrate-reality';
  colors = [] as Color[];
  pool = {
    'blind-eternities': Rarity.BOSS,
  };
  activatedAbility = desecrateRealityEffect;
}
