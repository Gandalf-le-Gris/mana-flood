import type { Color } from "../Color";
import { regenerateEffects } from "../effects/enemy/RegenerateEffect";
import { Creature } from "./Creature";

export class Soldier extends Creature {
  name = 'soldier';
  colors = ['W'] as Color[];

  hpModifier = .4;
  damageModifier = .4;
  speed = 1;

  colorAffinity = {
    W: 10,
    U: 0,
    B: 0,
    R: 0,
    G: 0,
    C: 0,
  };
  
  token = true;
}
