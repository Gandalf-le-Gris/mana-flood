import type { Color } from '../Color';
import { Rarity } from "../creatures/Creature";
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Artifact } from "./Artifact";

export class CursedTotem extends Artifact {
  name = 'cursed-totem';
  colors = ['B'] as Color[];

  pool = {
    'urborg': Rarity.UNCOMMON,
  }

  teamEffects = [affinityAnthemEffects.minorAffinityAnthemTeamBlack, affinityAnthemEffects.dislikeAffinityAnthemTeamAll];
}
