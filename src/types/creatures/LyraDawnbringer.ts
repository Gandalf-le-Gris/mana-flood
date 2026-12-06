import type { Color } from "../Color";
import { healingEffects } from "../effects/activated/HealingEffects";
import { regenerateEffects } from '../effects/enemy/RegenerateEffect';
import { lifelinkEffect } from "../effects/team/LifelinkEffect";
import { Creature, Rarity } from "./Creature";

export class LyraDawnbringer extends Creature {
  name = 'lyra-dawnbringer';
  colors = ['W'] as Color[];

  hpModifier = .9;
  damageModifier = .7;
  speed = 2;

  colorAffinity = {
    W: 20,
    U: 0,
    B: 0,
    R: 0,
    G: 0,
    C: 0,
  };

  pool = {
    'new-benalia': Rarity.RARE,
  };
  
  enemyEffects = [regenerateEffects.regenerateEnemies];
  teamEffects = [lifelinkEffect];
  activatedAbility = healingEffects.majorHealing;
}
