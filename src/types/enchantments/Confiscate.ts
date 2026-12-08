import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { betterArtifactRewardsEffect } from '../effects/team/BetterArtifactRewardsEffect';
import { Enchantment } from "./Enchantment";

export class Confiscate extends Enchantment {
  name = 'confiscate';
  colors = ['U'] as Color[];

  pool = {
    'tolaria': Rarity.RARE,
  }

  teamEffects = [betterArtifactRewardsEffect];
}
