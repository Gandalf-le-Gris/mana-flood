import type { Color } from '../Color';
import { Rarity } from "../creatures/Creature";
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Artifact } from "./Artifact";

export class HerosHeirloom extends Artifact {
  name = 'hero-s-heirloom';
  colors = ['W'] as Color[];

  pool = {
    'new-benalia': Rarity.BOSS,
  }

  teamEffects = [affinityAnthemEffects.minorAffinityAnthemTeamWhite, affinityAnthemEffects.affinityAnthemConditionalFullHpWhite];
}
