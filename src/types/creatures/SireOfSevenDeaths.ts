import type { Color } from "../Color";
import { executionEffects } from '../effects/activated/ExecutionEffects';
import { damageShieldEffects } from '../effects/enemy/DamageShieldEffects';
import { regenerateEffects } from '../effects/enemy/RegenerateEffect';
import { killConversionEffects } from '../effects/team/KillConversionEffects';
import { killHealEffect } from '../effects/team/KillHealEffect';
import { Creature, Rarity } from "./Creature";

export class SireOfSevenDeaths extends Creature {
  name = 'sire-of-seven-deaths';
  colors = [] as Color[];

  hpModifier = .8;
  damageModifier = .8;
  speed = 3;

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

  enemyEffects = [damageShieldEffects.normal, regenerateEffects.regenerateSelf];
  teamEffects = [killHealEffect, killConversionEffects.colorlessConversion];
  activatedAbility = executionEffects.assassination;
}
