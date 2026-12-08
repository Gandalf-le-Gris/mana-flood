import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { delayImmunityEffects } from '../effects/shared/DelayImmunityEffects';
import { spellDelayEffects } from '../effects/team/SpellDelayEffects';
import { Enchantment } from "./Enchantment";

export class Opposition extends Enchantment {
  name = 'opposition';
  colors = ['U'] as Color[];

  pool = {
    'tolaria': Rarity.BOSS,
  }

  teamEffects = [spellDelayEffects.all, delayImmunityEffects.team];
}
