import type { Color } from "../Color";
import { healingEffects } from '../effects/activated/HealingEffects';
import { regenerateEffects } from '../effects/enemy/RegenerateEffect';
import { matchHealEffect } from '../effects/team/MatchHealEffect';
import { Creature, Rarity } from "./Creature";

export class GuardianOfNewBenalia extends Creature {
  name = 'guardian-of-new-benalia';
  colors = ['W'] as Color[];

  hpModifier = .7;
  damageModifier = .6;
  speed = 3;

  colorAffinity = {
    W: 12,
    U: 0,
    B: 0,
    R: 0,
    G: 2,
    C: 2,
  };

  pool = {
    'new-benalia': Rarity.UNCOMMON,
  };
  
  enemyEffects = [regenerateEffects.regenerateEnemies];
  teamEffects = [matchHealEffect];
  activatedAbility = healingEffects.healing;
}
