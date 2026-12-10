import type { Color } from "../Color";
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { turnEndConversionEffects } from '../effects/shared/TurnEndConversionEffects';
import { Creature, Rarity } from "./Creature";

export class LlanowarLoamspeaker extends Creature {
  name = 'llanowar-loamspeaker';
  colors = ['G'] as Color[];

  hpModifier = 1;
  damageModifier = .3;
  speed = 3;

  colorAffinity = {
    W: 2,
    U: 0,
    B: 2,
    R: 0,
    G: 8,
    C: 0,
  };

  pool = {
    'llanowar': Rarity.UNCOMMON,
  };

  enemyEffects = [turnEndConversionEffects.greenConversion];
  teamEffects = [affinityAnthemEffects.affinityAnthemNeighborsGreen];
  activatedAbility = conversionEffects.greenConversion;
}
