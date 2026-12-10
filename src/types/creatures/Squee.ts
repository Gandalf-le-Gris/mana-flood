import type { Color } from "../Color";
import { healingEffects } from '../effects/activated/HealingEffects';
import { damageShieldEffects } from '../effects/enemy/DamageShieldEffects';
import { regenerateEffects } from '../effects/enemy/RegenerateEffect';
import { lifelinkEffects } from '../effects/team/LifelinkEffects';
import { sturdyEffect } from '../effects/team/sturdyEffect';
import { Creature, Rarity } from "./Creature";

export class Squee extends Creature {
  name = 'squee';
  colors = ['R'] as Color[];

  hpModifier = 1.4;
  damageModifier = .6;
  speed = 2;

  colorAffinity = {
    W: 7,
    U: 0,
    B: 0,
    R: 18,
    G: 0,
    C: 0,
  };

  pool = {
    'shiv': Rarity.BOSS,
  };

  enemyEffects = [regenerateEffects.regenerateSelf, damageShieldEffects.major];
  teamEffects = [sturdyEffect, regenerateEffects.regenerateTeam, lifelinkEffects.red];
  activatedAbility = healingEffects.fullHeal;
}
