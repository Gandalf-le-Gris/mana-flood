import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { attackedRechargeEffects } from '../effects/team/AttackedRechargeEffects';
import { Enchantment } from "./Enchantment";

export class Telepathy extends Enchantment {
  name = 'telepathy';
  colors = ['U'] as Color[];

  pool = {
    'tolaria': Rarity.UNCOMMON,
  }

  teamEffects = [attackedRechargeEffects.randomCreatureRecharge];
}
