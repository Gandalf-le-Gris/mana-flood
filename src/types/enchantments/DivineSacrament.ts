import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Enchantment } from "./Enchantment";

export class DivineSacrament extends Enchantment {
  name = 'divine-sacrament';
  colors = ['W'] as Color[];

  pool = {
    'new-benalia': Rarity.BOSS,
  }

  teamEffects = [affinityAnthemEffects.affinityAnthemTeamWhite];
}
