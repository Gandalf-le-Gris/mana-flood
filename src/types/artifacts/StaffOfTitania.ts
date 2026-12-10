import type { Color } from '../Color';
import { Rarity } from "../creatures/Creature";
import { destructionConversionFusedEffects } from '../effects/activated/DestructionConversionFusedEffects';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Artifact } from "./Artifact";

export class StaffOfTitania extends Artifact {
  name = 'staff-of-titania';
  colors = ['G'] as Color[];

  pool = {
    'llanowar': Rarity.BOSS,
  }

  teamEffects = [affinityAnthemEffects.minorAffinityAnthemTeamGreen];
  activatedAbility = destructionConversionFusedEffects.greenDestructionConversion;
}
