import type { Color } from "../Color";
import { regenerateEffects } from '../effects/enemy/RegenerateEffect';
import { turnEndDecayEffect } from '../effects/enemy/TurnEndDecayEffect';
import { sturdyEffect } from '../effects/team/sturdyEffect';
import { Creature, Rarity } from "./Creature";

export class DrudgeSentinel extends Creature {
  name = 'drudge-sentinel';
  colors = ['B'] as Color[];

  hpModifier = .3;
  damageModifier = .7;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 9,
    R: 0,
    G: 0,
    C: 3,
  };

  pool = {
    'urborg': Rarity.COMMON,
  };

  enemyEffects = [regenerateEffects.regenerateSelf];
  teamEffects = [sturdyEffect, turnEndDecayEffect];
}
