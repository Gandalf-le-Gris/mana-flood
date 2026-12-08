import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { spellConversionEffects } from '../effects/shared/SpellConversionEffects';
import { Enchantment } from "./Enchantment";

export class ArcaneFlight extends Enchantment {
  name = 'arcane-flight';
  colors = ['U'] as Color[];

  pool = {
    'tolaria': Rarity.COMMON,
  }

  teamEffects = [spellConversionEffects.blueConversion];
}
