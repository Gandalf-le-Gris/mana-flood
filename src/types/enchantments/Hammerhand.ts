import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { battleStartDamageEffects } from '../effects/shared/BattleStartDamageEffect';
import { Enchantment } from "./Enchantment";

export class Hammerhand extends Enchantment {
  name = 'hammerhand';
  colors = ['R'] as Color[];

  pool = {
    'shiv': Rarity.COMMON,
  }

  teamEffects = [battleStartDamageEffects.team.normal];
}
