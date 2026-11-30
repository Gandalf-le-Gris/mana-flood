import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { extraRerollsEffect } from '../effects/team/ExtraRerollsEffect';
import { Enchantment } from "./Enchantment";

export class OneWithTheMultiverse extends Enchantment {
  name = 'one-with-the-multiverse';
  colors = ['U'] as Color[];

  pool = {
    'dominaria': Rarity.BOSS,
  }

  teamEffects = [extraRerollsEffect, affinityAnthemEffects.affinityAnthemTeamAll];
}
