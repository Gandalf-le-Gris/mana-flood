import type { Color } from "../Color";
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { affinityEffects } from '../effects/shared/AffinityEffects';
import { Creature, Rarity } from "./Creature";

export class LlanowarTribe extends Creature {
  name = 'llanowar-tribe';
  colors = ['G'] as Color[];

  hpModifier = .7;
  damageModifier = .6;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 4,
    R: 0,
    G: 12,
    C: 0,
  };

  pool = {
    'llanowar': Rarity.UNCOMMON,
  };

  enemyEffects = [affinityEffects.greenGreaterAffinity];
  teamEffects = [affinityEffects.greenAffinity];
  activatedAbility = conversionEffects.greenConversion;
}
