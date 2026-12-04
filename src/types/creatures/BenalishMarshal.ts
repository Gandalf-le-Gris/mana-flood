import type { Color } from "../Color";
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { affinityEffects } from '../effects/shared/AffinityEffects';
import { Creature, Rarity } from "./Creature";

export class BenalishMarshal extends Creature {
  name = 'benalish-marshal';
  colors = ['W'] as Color[];

  hpModifier = .7;
  damageModifier = .6;
  speed = 2;

  colorAffinity = {
    W: 8,
    U: 0,
    B: 0,
    R: 2,
    G: 0,
    C: 2,
  };

  pool = {
    'new-benalia': Rarity.UNCOMMON,
  };
  
  enemyEffects = [affinityEffects.whiteGreaterAffinity];
  teamEffects = [affinityAnthemEffects.affinityAnthemNeighborsWhite];
  activatedAbility = conversionEffects.whiteConversion;
}
