import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { lifelinkEffects } from '../effects/team/LifelinkEffects';
import { Enchantment } from "./Enchantment";

export class StrongholdArena extends Enchantment {
  name = 'stronghold-arena';
  colors = ['B'] as Color[];

  pool = {
    'urborg': Rarity.UNCOMMON,
  }

  teamEffects = [lifelinkEffects.black];
}
