import type { Color } from "../Color";
import { regenerateEffects } from '../effects/enemy/RegenerateEffect';
import { Creature, Rarity } from "./Creature";

export class AnointedChorister extends Creature {
  name = 'anointed-chorister';
  colors = ['W'] as Color[];

  hpModifier = .7;
  damageModifier = .3;
  speed = 3;

  colorAffinity = {
    W: 12,
    U: 0,
    B: 0,
    R: 0,
    G: 0,
    C: 0,
  };

  pool = {
    'new-benalia': Rarity.COMMON,
  };
  
  enemyEffects = [regenerateEffects.regenerateSelf];
  teamEffects = [regenerateEffects.regenerateTeam];
}
