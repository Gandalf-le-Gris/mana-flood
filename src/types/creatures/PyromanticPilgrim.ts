import type { Color } from "../Color";
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { turnEndConversionEffects } from '../effects/shared/TurnEndConversionEffects';
import { Creature, Rarity } from "./Creature";

export class PyromanticPilgrim extends Creature {
  name = 'pyromantic-pilgrim';
  colors = ['R'] as Color[];

  hpModifier = .4;
  damageModifier = .6;
  speed = 1;

  colorAffinity = {
    W: 2,
    U: 2,
    B: 0,
    R: 8,
    G: 0,
    C: 0,
  };

  pool = {
    'shiv': Rarity.COMMON,
  };

  enemyEffects = [turnEndConversionEffects.redConversion];
  activatedAbility = conversionEffects.minorRedConversion;
}
