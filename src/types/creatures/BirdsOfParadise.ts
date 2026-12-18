import type { Color } from "../Color";
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { turnEndConversionEffects } from '../effects/shared/TurnEndConversionEffects';
import { Creature, Rarity } from "./Creature";

export class BirdsOfParadise extends Creature {
  name = 'birds-of-paradise';
  colors = ['G'] as Color[];

  hpModifier = .6;
  damageModifier = .3;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 2,
    B: 0,
    R: 0,
    G: 10,
    C: 0,
  };

  pool = {
    'ravnica': Rarity.COMMON,
  };

  enemyEffects = [turnEndConversionEffects.anyConversion];
  activatedAbility = conversionEffects.minorSmartConversion;
}
