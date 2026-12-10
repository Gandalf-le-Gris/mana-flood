import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Enchantment } from "./Enchantment";

export class GoblinOriflamme extends Enchantment {
  name = 'goblin-oriflamme';
  colors = ['R'] as Color[];

  pool = {
    'shiv': Rarity.BOSS,
  }

  teamEffects = [affinityAnthemEffects.affinityAnthemTeamRed];
}
