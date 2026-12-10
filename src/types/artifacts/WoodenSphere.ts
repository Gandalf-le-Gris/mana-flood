import type { Color } from '../Color';
import { Rarity } from "../creatures/Creature";
import { proportionateEffects } from '../effects/activated/ProportionateEffects';
import { Artifact } from "./Artifact";

export class WoodenSphere extends Artifact {
  name = 'wooden-sphere';
  colors = ['G'] as Color[];

  pool = {
    'llanowar': Rarity.UNCOMMON,
  }

  activatedAbility = proportionateEffects.healGreen;
}
