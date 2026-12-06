import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { turnEndConversionEffects } from "../effects/shared/TurnEndConversionEffects";
import { Enchantment } from "./Enchantment";

export class GlasswingGrace extends Enchantment {
  name = 'glasswing-grace';
  colors = ['W'] as Color[];

  pool = {
    'new-benalia': Rarity.COMMON,
  }

  teamEffects = [turnEndConversionEffects.whiteConversion];
}
