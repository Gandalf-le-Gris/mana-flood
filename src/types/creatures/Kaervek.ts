import type { Color } from "../Color";
import { executionEffects } from '../effects/activated/ExecutionEffects';
import { killHealEffect } from '../effects/team/KillHealEffect';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Creature, Rarity } from "./Creature";

export class Kaervek extends Creature {
  name = 'kaervek';
  colors = ['B'] as Color[];

  hpModifier = .7;
  damageModifier = 1.3;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 12,
    R: 7,
    G: 0,
    C: 2,
  };

  pool = {
    'urborg': Rarity.BOSS,
  };

  enemyEffects = [affinityAnthemEffects.hatredAffinityAnthemTeamAll];
  teamEffects = [affinityAnthemEffects.majorAffinityAnthemTeamAll, killHealEffect];
  activatedAbility = executionEffects.assassination;
}
