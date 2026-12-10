import type { Color } from "../Color";
import { turnEndConversionEffects } from '../effects/shared/TurnEndConversionEffects';
import { Creature, Rarity } from "./Creature";

export class LlanowarVisionary extends Creature {
  name = 'llanowar-visionary';
  colors = ['G'] as Color[];

  hpModifier = .5;
  damageModifier = .5;
  speed = 3;

  colorAffinity = {
    W: 0,
    U: 2,
    B: 0,
    R: 0,
    G: 10,
    C: 0,
  };

  pool = {
    'llanowar': Rarity.COMMON,
  };

  enemyEffects = [turnEndConversionEffects.greenConversion];
  teamEffects = [turnEndConversionEffects.greenConversion];
}
