import type { Color } from "../Color";
import { proportionateEffects } from '../effects/activated/ProportionateEffects';
import { battleStartDamageEffects } from '../effects/shared/BattleStartDamageEffect';
import { killConversionEffects } from '../effects/team/KillConversionEffects';
import { Creature, Rarity } from "./Creature";

export class GlaringFleshraker extends Creature {
  name = 'glaring-fleshraker';
  colors = [] as Color[];

  hpModifier = .6;
  damageModifier = .7;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 0,
    R: 0,
    G: 0,
    C: 16,
  };

  pool = {
    'blind-eternities': Rarity.UNCOMMON,
  };

  enemyEffects = [battleStartDamageEffects.enemy.normal];
  teamEffects = [killConversionEffects.colorlessConversion];
  activatedAbility = proportionateEffects.damageColorless;
}
