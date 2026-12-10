import type { Color } from "../Color";
import { damageEffects } from '../effects/activated/DamageEffects';
import { turnEndDestructionEffects } from '../effects/shared/TurnEndDestructionEffects';
import { Creature, Rarity } from "./Creature";

export class KavuClimber extends Creature {
  name = 'kavu-climber';
  colors = ['G'] as Color[];

  hpModifier = .4;
  damageModifier = .6;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 0,
    R: 4,
    G: 8,
    C: 0,
  };

  pool = {
    'llanowar': Rarity.COMMON,
  };

  enemyEffects = [turnEndDestructionEffects.greenDestruction];
  activatedAbility = damageEffects.minorDamage;
}
