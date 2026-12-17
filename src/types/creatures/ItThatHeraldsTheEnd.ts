import type { Color } from "../Color";
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Creature, Rarity } from "./Creature";

export class ItThatHeraldsTheEnd extends Creature {
  name = 'it-that-heralds-the-end';
  colors = [] as Color[];

  hpModifier = .8;
  damageModifier = .5;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 0,
    R: 0,
    G: 0,
    C: 12,
  };

  pool = {
    'blind-eternities': Rarity.UNCOMMON,
  };

  enemyEffects = [affinityAnthemEffects.dislikeAffinityAnthemTeamAll];
  teamEffects = [affinityAnthemEffects.affinityAnthemNeighborsColorless];
  activatedAbility = conversionEffects.minorColorlessConversion;
}
