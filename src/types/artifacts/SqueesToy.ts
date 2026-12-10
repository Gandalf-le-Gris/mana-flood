import type { Color } from '../Color';
import { Rarity } from "../creatures/Creature";
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { sturdyEffect } from '../effects/team/sturdyEffect';
import { Artifact } from "./Artifact";

export class SqueesToy extends Artifact {
  name = 'squee-s-toy';
  colors = ['R'] as Color[];

  pool = {
    'shiv': Rarity.RARE,
  }

  teamEffects = [sturdyEffect, affinityAnthemEffects.minorAffinityAnthemSelfRed];
}
