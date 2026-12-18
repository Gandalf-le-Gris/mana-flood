import type { Color } from "../Color";
import { delayImmunityEffects } from '../effects/shared/DelayImmunityEffects';
import { Creature, Rarity } from "./Creature";

export class Humongulus extends Creature {
  name = 'humongulus';
  colors = ['U'] as Color[];

  hpModifier = .6;
  damageModifier = .6;
  speed = 3;

  colorAffinity = {
    W: 2,
    U: 10,
    B: 0,
    R: 0,
    G: 0,
    C: 0,
  };

  pool = {
    'ravnica': Rarity.COMMON,
  };

  enemyEffects = [delayImmunityEffects.enemy];
  teamEffects = [delayImmunityEffects.team];
}
