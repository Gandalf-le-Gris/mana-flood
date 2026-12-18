import type { Color } from "../Color";
import { damageEffects } from '../effects/activated/DamageEffects';
import { firebreathingEffects } from '../effects/team/FirebreathingEffects';
import { Creature, Rarity } from "./Creature";

export class FencingAce extends Creature {
  name = 'fencing-ace';
  colors = ['W'] as Color[];

  hpModifier = .4;
  damageModifier = .6;
  speed = 1;

  colorAffinity = {
    W: 10,
    U: 0,
    B: 0,
    R: 2,
    G: 0,
    C: 0,
  };

  pool = {
    'ravnica': Rarity.COMMON,
  };

  enemyEffects = [firebreathingEffects.enemy.normal.B];
  activatedAbility = damageEffects.minorDamage;
}
