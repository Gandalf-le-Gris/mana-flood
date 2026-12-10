import type { Color } from "../Color";
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { damageShieldEffects } from '../effects/enemy/DamageShieldEffects';
import { affinityEffects } from '../effects/shared/AffinityEffects';
import { enhancedConversionEffect } from '../effects/shared/EnhancedConversionEffect';
import { conversionConversionEffect } from '../effects/team/ConversionConversionEffect';
import { Creature, Rarity } from "./Creature";

export class Freyalise extends Creature {
  name = 'freyalise';
  colors = ['G'] as Color[];

  hpModifier = 1.1;
  damageModifier = .9;
  speed = 1;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 0,
    R: 0,
    G: 20,
    C: 5,
  };

  pool = {
    'llanowar': Rarity.BOSS,
  };

  enemyEffects = [damageShieldEffects.blue, damageShieldEffects.black, affinityEffects.greenGreaterAffinity];
  teamEffects = [enhancedConversionEffect, conversionConversionEffect];
  activatedAbility = conversionEffects.majorGreenConversion;

  summons = ['llanowar-elves', 'llanowar-elves'];
}
