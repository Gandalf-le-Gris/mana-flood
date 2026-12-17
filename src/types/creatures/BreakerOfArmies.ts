import type { Color } from "../Color";
import { destructionEffects } from '../effects/activated/DestructionEffects';
import { damageShieldEffects } from '../effects/enemy/DamageShieldEffects';
import { delayImmunityEffects } from '../effects/shared/DelayImmunityEffects';
import { turnEndDestructionEffects } from '../effects/shared/TurnEndDestructionEffects';
import { Creature, Rarity } from "./Creature";

export class BreakerOfArmies extends Creature {
  name = 'breaker-of-armies';
  colors = [] as Color[];

  hpModifier = .3;
  damageModifier = 1;
  speed = 4;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 2,
    R: 2,
    G: 0,
    C: 12,
  };

  pool = {
    'blind-eternities': Rarity.UNCOMMON,
  };

  enemyEffects = [damageShieldEffects.normal, delayImmunityEffects.enemy];
  teamEffects = [delayImmunityEffects.team, turnEndDestructionEffects.colorlessDestruction];
  activatedAbility = destructionEffects.colorlessDestruction;
}
