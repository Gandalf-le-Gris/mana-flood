import type { Color } from "../Color";
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { affinityEffects } from '../effects/shared/AffinityEffects';
import { turnEndConversionEffects } from '../effects/shared/TurnEndConversionEffects';
import { conversionHealEffect } from '../effects/team/ConversionHealEffect';
import { Creature, Rarity } from "./Creature";

export class Marwyn extends Creature {
  name = 'marwyn';
  colors = ['G'] as Color[];

  hpModifier = 1.1;
  damageModifier = .5;
  speed = 2;

  colorAffinity = {
    W: 5,
    U: 0,
    B: 0,
    R: 0,
    G: 15,
    C: 0,
  };

  pool = {
    'llanowar': Rarity.RARE,
  };

  enemyEffects = [affinityEffects.greenGreaterAffinity, turnEndConversionEffects.greenConversion];
  teamEffects = [conversionHealEffect];
  activatedAbility = conversionEffects.majorGreenConversion;
}
