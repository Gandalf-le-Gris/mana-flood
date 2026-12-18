import type { Color } from "../Color";
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { turnEndConversionEffects } from '../effects/shared/TurnEndConversionEffects';
import { Creature, Rarity } from "./Creature";

export class Prismite extends Creature {
  name = 'prismite';
  colors = [] as Color[];

  hpModifier = .5;
  damageModifier = .5;
  speed = 2;

  colorAffinity = {
    W: 2,
    U: 2,
    B: 2,
    R: 2,
    G: 2,
    C: 2,
  };

  pool = {
    'ravnica': Rarity.COMMON,
  };

  enemyEffects = [turnEndConversionEffects.majorAnyConversion];
  teamEffects = [affinityAnthemEffects.minorAffinityAnthemNeighborsAll];
}
