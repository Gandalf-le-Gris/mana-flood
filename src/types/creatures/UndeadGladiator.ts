import type { Color } from "../Color";
import { sacrificeEffects } from '../effects/activated/SacrificeEffects';
import { killHealEffect } from '../effects/team/KillHealEffect';
import { regenerateEffects } from '../effects/enemy/RegenerateEffect';
import { Creature, Rarity } from "./Creature";

export class UndeadGladiator extends Creature {
  name = 'undead-gladiator';
  colors = ['B'] as Color[];

  hpModifier = .8;
  damageModifier = .7;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 10,
    R: 6,
    G: 0,
    C: 0,
  };

  pool = {
    'urborg': Rarity.UNCOMMON,
  };

  enemyEffects = [regenerateEffects.regenerateSelf];
  teamEffects = [killHealEffect];
  activatedAbility = sacrificeEffects.minorSacrifice;
}
