import type { Color } from "../Color";
import { destructionConversionFusedEffects } from '../effects/activated/DestructionConversionFusedEffects';
import { battleStartDamageEffects } from '../effects/shared/BattleStartDamageEffect';
import { conversionDamageEffect } from '../effects/team/ConversionDamageEffect';
import { Creature, Rarity } from "./Creature";

export class Hallar extends Creature {
  name = 'hallar';
  colors = ['R', 'G'] as Color[];

  hpModifier = .7;
  damageModifier = .9;
  speed = 1;

  colorAffinity = {
    W: 2,
    U: 0,
    B: 0,
    R: 8,
    G: 10,
    C: 0,
  };

  pool = {
    'llanowar': Rarity.RARE,
  };

  enemyEffects = [battleStartDamageEffects.enemy.major];
  teamEffects = [conversionDamageEffect];
  activatedAbility = destructionConversionFusedEffects.redDestructionConversion;
}
