import type { Color } from "../Color";
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { turnEndConversionEffects } from '../effects/shared/TurnEndConversionEffects';
import { firebreathingEffects } from '../effects/team/FirebreathingEffects';
import { Creature, Rarity } from "./Creature";

export class Darigaaz extends Creature {
  name = 'darigaaz';
  colors = ['B', 'R', 'G'] as Color[];

  hpModifier = 1.1;
  damageModifier = .9;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 7,
    R: 11,
    G: 7,
    C: 0,
  };

  pool = {
    'shiv': Rarity.BOSS,
  };

  enemyEffects = [firebreathingEffects.enemy.major.R, turnEndConversionEffects.majorRedConversion];
  teamEffects = [firebreathingEffects.team.major, affinityAnthemEffects.minorAffinityAnthemTeamRed];
  activatedAbility = conversionEffects.majorRedConversion;
}
