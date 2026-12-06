import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Enchantment } from "./Enchantment";

export class Dub extends Enchantment {
  name = 'dub';
  colors = ['W'] as Color[];

  pool = {
    'new-benalia': Rarity.UNCOMMON,
  }

  teamEffects = [affinityAnthemEffects.minorAffinityAnthemTeamWhite, affinityAnthemEffects.dislikeAffinityAnthemTeamBlack];
}
