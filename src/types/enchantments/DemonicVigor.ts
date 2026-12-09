import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Enchantment } from "./Enchantment";

export class DemonicVigor extends Enchantment {
  name = 'demonic-vigor';
  colors = ['B'] as Color[];

  pool = {
    'urborg': Rarity.RARE,
  }

  teamEffects = [affinityAnthemEffects.affinityAnthemConditionalLowHpBlack];
}
