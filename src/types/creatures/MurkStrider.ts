import type { Color } from "../Color";
import { affinityEffects } from '../effects/shared/AffinityEffects';
import { Creature, Rarity } from "./Creature";

export class MurkStrider extends Creature {
  name = 'murk-strider';
  colors = [] as Color[];

  hpModifier = .5;
  damageModifier = .5;
  speed = 3;

  colorAffinity = {
    W: 0,
    U: 2,
    B: 0,
    R: 0,
    G: 0,
    C: 10,
  };

  pool = {
    'blind-eternities': Rarity.COMMON,
  };

  enemyEffects = [affinityEffects.colorlessAffinity];
  teamEffects = [affinityEffects.colorlessAffinity];
}
