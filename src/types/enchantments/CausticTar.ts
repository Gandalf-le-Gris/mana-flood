import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { turnEndConversionEffects } from "../effects/shared/TurnEndConversionEffects";
import { Enchantment } from "./Enchantment";

export class CausticTar extends Enchantment {
  name = 'caustic-tar';
  colors = ['B'] as Color[];

  pool = {
    'urborg': Rarity.COMMON,
  }

  teamEffects = [turnEndConversionEffects.blackConversion];
}
