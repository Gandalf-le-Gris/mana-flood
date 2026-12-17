import type { Color } from '../Color';
import { Rarity } from "../creatures/Creature";
import { affinityEffects } from '../effects/shared/AffinityEffects';
import { Artifact } from "./Artifact";

export class IdolOfFalseGods extends Artifact {
  name = 'idol-of-false-gods';
  colors = [] as Color[];

  pool = {
    'blind-eternities': Rarity.COMMON,
  }

  teamEffects = [affinityEffects.colorlessAffinity];
}
