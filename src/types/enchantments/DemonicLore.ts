import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { turnEndDecayEffect } from '../effects/enemy/TurnEndDecayEffect';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Enchantment } from "./Enchantment";

export class DemonicLore extends Enchantment {
  name = 'demonic-lore';
  colors = ['B'] as Color[];

  pool = {
    'urborg': Rarity.BOSS,
  }

  teamEffects = [affinityAnthemEffects.majorAffinityAnthemTeamBlack, turnEndDecayEffect];
}
