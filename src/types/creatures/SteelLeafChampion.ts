import type { Color } from "../Color";
import { affinityEffects } from '../effects/shared/AffinityEffects';
import { conversionConversionEffect } from '../effects/team/ConversionConversionEffect';
import { Creature, Rarity } from "./Creature";

export class SteelLeafChampion extends Creature {
  name = 'steel-leaf-champion';
  colors = ['G'] as Color[];

  hpModifier = .5;
  damageModifier = .8;
  speed = 1;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 0,
    R: 0,
    G: 16,
    C: 0,
  };

  pool = {
    'llanowar': Rarity.UNCOMMON,
  };

  enemyEffects = [affinityEffects.greenGreaterAffinity];
  teamEffects = [conversionConversionEffect];
}
