import type { Color } from "../Color";
import { damageEffects } from '../effects/activated/DamageEffects';
import { battleStartDamageEffects } from '../effects/shared/BattleStartDamageEffect';
import { turnEndConversionEffects } from '../effects/shared/TurnEndConversionEffects';
import { battleEndRechargeEffects } from '../effects/team/BattleEndRechargeEffects';
import { Creature, Rarity } from "./Creature";

export class DecimatorOfTheProvinces extends Creature {
  name = 'decimator-of-the-provinces';
  colors = [] as Color[];

  hpModifier = .6;
  damageModifier = 1;
  speed = 1;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 0,
    R: 2,
    G: 6,
    C: 14,
  };

  pool = {
    'blind-eternities': Rarity.RARE,
  };

  enemyEffects = [battleStartDamageEffects.enemy.major];
  teamEffects = [battleEndRechargeEffects.randomCreatureRecharge, turnEndConversionEffects.majorColorlessConversion];
  activatedAbility = damageEffects.stampedeDamage;
}
