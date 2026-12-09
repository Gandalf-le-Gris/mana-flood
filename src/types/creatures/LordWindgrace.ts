import type { Color } from "../Color";
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { conversionLockEffect } from '../effects/enemy/ConversionLockEffect';
import { destructionLockEffect } from '../effects/enemy/DestructionLockEffect';
import { turnEndDestructionEffects } from '../effects/shared/TurnEndDestructionEffects';
import { Creature, Rarity } from "./Creature";

export class LordWindgrace extends Creature {
  name = 'lord-windgrace';
  colors = ['B', 'R', 'G'] as Color[];

  hpModifier = .8;
  damageModifier = .8;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 8,
    R: 6,
    G: 6,
    C: 0,
  };

  pool = {
    'urborg': Rarity.RARE,
  };

  enemyEffects = [conversionLockEffect, destructionLockEffect];
  teamEffects = [turnEndDestructionEffects.greenDestruction, turnEndDestructionEffects.redDestruction, turnEndDestructionEffects.blackDestruction];
  activatedAbility = conversionEffects.adaptiveConversion;
}
