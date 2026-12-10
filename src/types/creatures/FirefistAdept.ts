import type { Color } from "../Color";
import { damageEffects } from '../effects/activated/DamageEffects';
import { battleStartDamageEffects } from '../effects/shared/BattleStartDamageEffect';
import { Creature, Rarity } from "./Creature";

export class FirefistAdept extends Creature {
  name = 'firefist-adept';
  colors = ['R'] as Color[];

  hpModifier = .6;
  damageModifier = .7;
  speed = 1;

  colorAffinity = {
    W: 2,
    U: 2,
    B: 0,
    R: 12,
    G: 0,
    C: 0,
  };

  pool = {
    'shiv': Rarity.UNCOMMON,
  };

  enemyEffects = [battleStartDamageEffects.enemy.normal];
  teamEffects = [battleStartDamageEffects.team.major];
  activatedAbility = damageEffects.damage;
}
