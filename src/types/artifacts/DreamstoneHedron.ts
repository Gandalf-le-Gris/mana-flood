import type { Color } from '../Color';
import { Rarity } from "../creatures/Creature";
import { shuffleEffect } from '../effects/activated/ShuffleEffect';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Artifact } from "./Artifact";

export class DreamstoneHedron extends Artifact {
  name = 'dreamstone-hedron';
  colors = [] as Color[];

  pool = {
    'blind-eternities': Rarity.RARE,
  }

  teamEffects = [affinityAnthemEffects.majorAffinityAnthemSelfColorless];
  activatedAbility = shuffleEffect;
}
