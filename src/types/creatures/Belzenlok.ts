import type { Color } from "../Color";
import { sacrificeEffects } from '../effects/activated/SacrificeEffects';
import { turnEndDecayEffect } from '../effects/enemy/TurnEndDecayEffect';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { lifelinkEffects } from '../effects/team/LifelinkEffects';
import { Creature, Rarity } from "./Creature";

export class Belzenlok extends Creature {
  name = 'belzenlok';
  colors = ['B'] as Color[];

  hpModifier = 1;
  damageModifier = 1;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 5,
    B: 18,
    R: 2,
    G: 0,
    C: 0,
  };

  pool = {
    'urborg': Rarity.BOSS,
  };

  enemyEffects = [turnEndDecayEffect, affinityAnthemEffects.dislikeAffinityAnthemTeamAll];
  teamEffects = [lifelinkEffects.black, affinityAnthemEffects.affinityAnthemConditionalLowHpBlack];
  activatedAbility = sacrificeEffects.majorSacrifice;
}
