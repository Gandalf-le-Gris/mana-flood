import type { Color } from "../Color";
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { turnEndConversionEffects } from '../effects/shared/TurnEndConversionEffects';
import { Creature, Rarity } from "./Creature";

export class ThallidSoothsayer extends Creature {
  name = 'thallid-soothsayer';
  colors = ['B'] as Color[];

  hpModifier = .6;
  damageModifier = .4;
  speed = 3;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 7,
    R: 0,
    G: 5,
    C: 0,
  };

  pool = {
    'urborg': Rarity.COMMON,
  };

  enemyEffects = [turnEndConversionEffects.blackConversion];
  activatedAbility = conversionEffects.minorBlackConversion;
}
