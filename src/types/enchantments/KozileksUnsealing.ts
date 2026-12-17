import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { killConversionEffects } from '../effects/team/KillConversionEffects';
import { Enchantment } from "./Enchantment";

export class KozileksUnsealing extends Enchantment {
  name = 'kozilek-s-unsealing';
  colors = [] as Color[];

  pool = {
    'blind-eternities': Rarity.RARE,
  }

  teamEffects = [killConversionEffects.colorlessConversion, affinityAnthemEffects.minorAffinityAnthemTeamColorless];
}
