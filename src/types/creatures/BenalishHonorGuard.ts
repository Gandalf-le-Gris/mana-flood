import type { Color } from "../Color";
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { affinityEffects } from '../effects/shared/AffinityEffects';
import { Creature, Rarity } from "./Creature";

export class BenalishHonorGuard extends Creature {
  name = 'benalish-honor-guard';
  colors = ['W'] as Color[];

  hpModifier = .5;
  damageModifier = .5;
  speed = 2;

  colorAffinity = {
    W: 10,
    U: 0,
    B: 0,
    R: 0,
    G: 0,
    C: 0,
  };

  pool = {
    'new-benalia': Rarity.COMMON,
  };
  
  enemyEffects = [affinityEffects.whiteAffinity];
  teamEffects = [affinityAnthemEffects.minorAffinityAnthemNeighborsWhite];
}
