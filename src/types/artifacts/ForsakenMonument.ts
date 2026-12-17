import type { Color } from '../Color';
import { Rarity } from "../creatures/Creature";
import { proportionateEffects } from '../effects/activated/ProportionateEffects';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Artifact } from "./Artifact";

export class ForsakenMonument extends Artifact {
  name = 'forsaken-monument';
  colors = [] as Color[];

  pool = {
    'blind-eternities': Rarity.BOSS,
  }

  teamEffects = [affinityAnthemEffects.affinityAnthemConditionalCreatureColorColorless];
  activatedAbility = proportionateEffects.healColorless;
}
