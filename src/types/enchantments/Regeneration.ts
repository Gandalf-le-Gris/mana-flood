import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { regenerateEffects } from '../effects/enemy/RegenerateEffect';
import { Enchantment } from "./Enchantment";

export class Regeneration extends Enchantment {
  name = 'regeneration';
  colors = ['G'] as Color[];

  pool = {
    'llanowar': Rarity.COMMON,
  }

  teamEffects = [regenerateEffects.regenerateTeam];
}
