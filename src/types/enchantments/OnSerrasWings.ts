import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { lifelinkEffects } from '../effects/team/LifelinkEffects';
import { Enchantment } from "./Enchantment";

export class OnSerrasWings extends Enchantment {
  name = 'on-serra-s-wings';
  colors = ['W'] as Color[];

  pool = {
    'new-benalia': Rarity.RARE,
  }

  teamEffects = [lifelinkEffects.white];
}
