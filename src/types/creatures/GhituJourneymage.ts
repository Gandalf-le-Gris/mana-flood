import type { Color } from "../Color";
import { battleStartDamageEffects } from '../effects/shared/BattleStartDamageEffect';
import { Creature, Rarity } from "./Creature";

export class GhituJourneymage extends Creature {
  name = 'ghitu-journeymage';
  colors = ['R'] as Color[];

  hpModifier = .3;
  damageModifier = .7;
  speed = 1;

  colorAffinity = {
    W: 0,
    U: 2,
    B: 0,
    R: 10,
    G: 0,
    C: 0,
  };

  pool = {
    'shiv': Rarity.COMMON,
  };

  enemyEffects = [battleStartDamageEffects.enemy.minor];
  teamEffects = [battleStartDamageEffects.team.normal];
}
