import type { Color } from '../Color';
import { Rarity } from "../creatures/Creature";
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { betterCreatureRewardsEffect } from '../effects/team/BetterCreatureRewardsEffect';
import { Artifact } from "./Artifact";

export class SparringConstruct extends Artifact {
  name = 'sparring-construct';
  colors = [] as Color[];

  pool = {
    'new-benalia': Rarity.COMMON,
  }

  teamEffects = [betterCreatureRewardsEffect, affinityAnthemEffects.hatredAffinityAnthemSelfAll];
}
