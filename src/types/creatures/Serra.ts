import type { Color } from "../Color";
import { healingEffects } from "../effects/activated/HealingEffects";
import { healBlockEffect } from "../effects/enemy/HealBlockEffect";
import { offensiveHealEffects } from "../effects/team/OffensiveHealEffects";
import { Creature, Rarity } from "./Creature";

export class Serra extends Creature {
  name = 'serra';
  colors = ['W'] as Color[];

  hpModifier = 1.2;
  damageModifier = .8;
  speed = 1;

  colorAffinity = {
    W: 20,
    U: 3,
    B: 0,
    R: 0,
    G: 0,
    C: 2,
  };

  pool = {
    'new-benalia': Rarity.BOSS,
  };

  enemyEffects = [healBlockEffect];
  teamEffects = [offensiveHealEffects.heal, offensiveHealEffects.overheal];
  activatedAbility = healingEffects.majorHealing;

  summons = ['serra-angel', 'serra-angel'];
}
