import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { battleEndRechargeEffects } from '../effects/team/BattleEndRechargeEffects';
import { Enchantment } from "./Enchantment";

export class EchoesOfEternity extends Enchantment {
  name = 'echoes-of-eternity';
  colors = [] as Color[];

  pool = {
    'blind-eternities': Rarity.BOSS,
  }

  teamEffects = [battleEndRechargeEffects.colorlessCreatureRecharge, affinityAnthemEffects.affinityAnthemConditionalCreatureColorColorless];
}
