import type { Color } from "../Color";
import { battleStartShuffleEffect } from '../effects/shared/BattleStartShuffleEffect';
import { Creature, Rarity } from "./Creature";

export class BurglarRat extends Creature {
  name = 'burglar-rat';
  colors = ['B'] as Color[];

  hpModifier = .5;
  damageModifier = .5;
  speed = 1;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 10,
    R: 2,
    G: 0,
    C: 0,
  };

  pool = {
    'ravnica': Rarity.COMMON,
  };

  enemyEffects = [battleStartShuffleEffect];
  teamEffects = [battleStartShuffleEffect];
}
