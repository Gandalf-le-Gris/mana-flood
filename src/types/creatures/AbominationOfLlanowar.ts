import type { Color } from "../Color";
import { destructionConversionFusedEffects } from '../effects/activated/DestructionConversionFusedEffects';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { turnEndConversionEffects } from '../effects/shared/TurnEndConversionEffects';
import { Creature, Rarity } from "./Creature";

export class AbominationOfLlanowar extends Creature {
  name = 'abomination-of-llanowar';
  colors = ['B', 'G'] as Color[];

  hpModifier = .6;
  damageModifier = 1.5;
  speed = 3;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 12,
    R: 0,
    G: 12,
    C: 0,
  };

  pool = {
    'llanowar': Rarity.RARE,
  };

  enemyEffects = [affinityAnthemEffects.hatredAffinityAnthemTeamAll, turnEndConversionEffects.majorBlackConversion];
  teamEffects = [affinityAnthemEffects.dislikeAffinityAnthemTeamAll, affinityAnthemEffects.majorAffinityAnthemSelfAll];
  activatedAbility = destructionConversionFusedEffects.blackDestructionConversion;
}
