import type { Color } from '../Color';
import { Rarity } from "../creatures/Creature";
import { killConversionEffects } from '../effects/team/KillConversionEffects';
import { Artifact } from "./Artifact";

export class TheReaverCleaver extends Artifact {
  name = 'the-reaver-cleaver';
  colors = ['R'] as Color[];

  pool = {
    'shiv': Rarity.UNCOMMON,
  }

  teamEffects = [killConversionEffects.majorRedConversion];
}
