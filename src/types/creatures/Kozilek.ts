import type { Color } from "../Color";
import { destructionEffects } from '../effects/activated/DestructionEffects';
import { damageShieldEffects } from '../effects/enemy/DamageShieldEffects';
import { lordEffect } from '../effects/enemy/LordEffect';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Creature, Rarity } from "./Creature";

export class Kozilek extends Creature {
  name = 'kozilek';
  colors = [] as Color[];

  hpModifier = 1;
  damageModifier = 1;
  speed = 3;

  colorAffinity = {
    W: 2,
    U: 5,
    B: 0,
    R: 0,
    G: 0,
    C: 18,
  };

  pool = {
    'blind-eternities': Rarity.BOSS,
  };

  enemyEffects = [lordEffect, damageShieldEffects.major];
  teamEffects = [affinityAnthemEffects.minorAffinityAnthemTeamColorless, affinityAnthemEffects.affinityAnthemConditionalCreatureColorColorless];
  activatedAbility = destructionEffects.fullColorlessDestruction;

  summons = ['herald-of-kozilek', 'herald-of-kozilek'];
}
