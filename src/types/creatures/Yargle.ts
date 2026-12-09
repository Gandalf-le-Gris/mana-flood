import type { Color } from "../Color";
import { Creature, Rarity } from "./Creature";

export class Yargle extends Creature {
  name = 'yargle';
  colors = ['B'] as Color[];

  hpModifier = .2;
  damageModifier = 1.8;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 16,
    R: 0,
    G: 0,
    C: 4,
  };

  pool = {
    'urborg': Rarity.RARE,
  };
}
