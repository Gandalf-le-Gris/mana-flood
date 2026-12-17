import type { Color } from "../Color";
import { destructionEffects } from '../effects/activated/DestructionEffects';
import { turnEndDestructionEffects } from '../effects/shared/TurnEndDestructionEffects';
import { Creature, Rarity } from "./Creature";

export class EmrakulsHatcher extends Creature {
  name = 'emrakul-s-hatcher';
  colors = [] as Color[];

  hpModifier = .4;
  damageModifier = .6;
  speed = 1;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 0,
    R: 2,
    G: 0,
    C: 10,
  };

  pool = {
    'blind-eternities': Rarity.COMMON,
  };

  enemyEffects = [turnEndDestructionEffects.colorlessDestruction];
  activatedAbility = destructionEffects.minorColorlessDestruction;
}
