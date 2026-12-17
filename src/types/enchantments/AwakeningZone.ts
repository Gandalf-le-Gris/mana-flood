import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { turnEndConversionEffects } from '../effects/shared/TurnEndConversionEffects';
import { Enchantment } from "./Enchantment";

export class AwakeningZone extends Enchantment {
  name = 'awakening-zone';
  colors = [] as Color[];

  pool = {
    'blind-eternities': Rarity.COMMON,
  }

  teamEffects = [turnEndConversionEffects.colorlessConversion];
}
