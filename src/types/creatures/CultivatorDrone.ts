import type { Color } from "../Color";
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { turnEndConversionEffects } from '../effects/shared/TurnEndConversionEffects';
import { Creature, Rarity } from "./Creature";

export class CultivatorDrone extends Creature {
  name = 'cultivator-drone';
  colors = [] as Color[];

  hpModifier = .6;
  damageModifier = .4;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 0,
    R: 0,
    G: 2,
    C: 10,
  };

  pool = {
    'blind-eternities': Rarity.COMMON,
  };

  enemyEffects = [turnEndConversionEffects.colorlessConversion];
  activatedAbility = conversionEffects.minorColorlessConversion;
}
