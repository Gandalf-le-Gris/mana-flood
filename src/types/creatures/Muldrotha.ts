import type { Color } from "../Color";
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { affinityEffects } from '../effects/shared/AffinityEffects';
import { turnEndDestructionEffects } from '../effects/shared/TurnEndDestructionEffects';
import { Creature, Rarity } from "./Creature";

export class Muldrotha extends Creature {
  name = 'muldrotha';
  colors = ['B', 'G', 'U'] as Color[];

  hpModifier = .8;
  damageModifier = .8;
  speed = 3;

  colorAffinity = {
    W: 0,
    U: 4,
    B: 8,
    R: 0,
    G: 4,
    C: 0,
  };

  pool = {
    'urborg': Rarity.RARE,
  };

  enemyEffects = [affinityEffects.blackGreaterAffinity, turnEndDestructionEffects.majorBlackDestruction];
  teamEffects = [affinityAnthemEffects.minorAffinityAnthemNeighborsGreen, affinityAnthemEffects.minorAffinityAnthemNeighborsBlue];
  activatedAbility = conversionEffects.majorBlackConversion;
}
