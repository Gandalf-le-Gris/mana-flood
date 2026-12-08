import type { Color } from "../Color";
import { battleStartCreatureDelayEffect } from '../effects/enemy/CreatureDelayEffect';
import { delayEffects } from '../effects/shared/DelayEffects';
import { Creature, Rarity } from "./Creature";

export class TeferisProtege extends Creature {
  name = 'teferi-s-protege';
  colors = ['U'] as Color[];

  hpModifier = .5;
  damageModifier = .5;
  speed = 2;

  colorAffinity = {
    W: 4,
    U: 8,
    B: 0,
    R: 0,
    G: 0,
    C: 0,
  };

  pool = {
    'tolaria': Rarity.COMMON,
  };

  enemyEffects = [battleStartCreatureDelayEffect];
  teamEffects = [delayEffects.minorDelay];
}
