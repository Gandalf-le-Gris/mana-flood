import type { Color } from "../Color";
import { battleStartDamageEffects } from '../effects/shared/BattleStartDamageEffect';
import { Creature, Rarity } from "./Creature";

export class DaggerCaster extends Creature {
  name = 'dagger-caster';
  colors = ['R'] as Color[];

  hpModifier = .4;
  damageModifier = .6;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 2,
    R: 10,
    G: 0,
    C: 0,
  };

  pool = {
    'ravnica': Rarity.COMMON,
  };

  enemyEffects = [battleStartDamageEffects.enemy.minor];
  teamEffects = [battleStartDamageEffects.team.normal];
}
