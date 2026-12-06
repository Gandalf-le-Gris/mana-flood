import type { Color } from '../Color';
import { Rarity } from "../creatures/Creature";
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { increasedHpEffect } from '../effects/team/IncreasedHpEffect';
import { Artifact } from "./Artifact";

export class ShieldOfTheRealm extends Artifact {
  name = 'shield-of-the-realm';
  colors = ['W'] as Color[];

  pool = {
    'new-benalia': Rarity.RARE,
  }

  teamEffects = [increasedHpEffect, affinityAnthemEffects.affinityAnthemSelfWhite];
}
