import type { Color } from '../Color';
import { Rarity } from "../creatures/Creature";
import { affinityEffects } from '../effects/shared/AffinityEffects';
import { Artifact } from "./Artifact";

export class BraidwoodCup extends Artifact {
  name = 'braidwood-cup';
  colors = ['G'] as Color[];

  pool = {
    'llanowar': Rarity.COMMON,
  }

  teamEffects = [affinityEffects.greenAffinity];
}
