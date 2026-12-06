import type { Color } from '../Color';
import { Rarity } from "../creatures/Creature";
import { proportionateEffects } from '../effects/activated/ProportionateEffects';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Artifact } from "./Artifact";

export class JoustingLance extends Artifact {
  name = 'jousting-lance';
  colors = ['W'] as Color[];

  pool = {
    'new-benalia': Rarity.UNCOMMON,
  }

  teamEffects = [affinityAnthemEffects.hatredAffinityAnthemSelfBlack];
  activatedAbility = proportionateEffects.damageWhite;
}
