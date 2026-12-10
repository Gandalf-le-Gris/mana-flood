import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { firebreathingEffects } from '../effects/team/FirebreathingEffects';
import { Enchantment } from "./Enchantment";

export class GhituFirebreathing extends Enchantment {
  name = 'ghitu-firebreathing';
  colors = ['R'] as Color[];

  pool = {
    'shiv': Rarity.UNCOMMON,
  }

  teamEffects = [firebreathingEffects.enchantment];
}
