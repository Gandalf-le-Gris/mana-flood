import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { affinityEffects } from '../effects/shared/AffinityEffects';
import { turnEndDestructionEffects } from '../effects/shared/TurnEndDestructionEffects';
import { Enchantment } from "./Enchantment";

export class FromBeyond extends Enchantment {
  name = 'from-beyond';
  colors = [] as Color[];

  pool = {
    'blind-eternities': Rarity.UNCOMMON,
  }

  teamEffects = [affinityEffects.colorlessGreaterAffinity, turnEndDestructionEffects.colorlessDestruction];
}
