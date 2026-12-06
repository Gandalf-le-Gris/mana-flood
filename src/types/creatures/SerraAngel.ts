import type { Color } from "../Color";
import { regenerateEffects } from "../effects/enemy/RegenerateEffect";
import { Creature } from "./Creature";

export class SerraAngel extends Creature {
  name = 'serra-angel';
  colors = ['W'] as Color[];

  hpModifier = .5;
  damageModifier = .5;
  speed = 2;

  colorAffinity = {
    W: 15,
    U: 0,
    B: 0,
    R: 0,
    G: 0,
    C: 0,
  };
  
  enemyEffects = [regenerateEffects.regenerateEnemies];

  token = true;
}
