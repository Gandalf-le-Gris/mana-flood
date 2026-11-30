import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { destructionDamageEffect } from '../effects/team/DestructionDamageEffect';
import { Enchantment } from "./Enchantment";

export class SeismicAssault extends Enchantment {
  name = 'seismic-assault';
  colors = ['R'] as Color[];

  pool = {
    'dominaria': Rarity.UNCOMMON,
  }

  teamEffects = [destructionDamageEffect];
}
