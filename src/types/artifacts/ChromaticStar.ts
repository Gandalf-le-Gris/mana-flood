import { Rarity } from "../creatures/Creature";
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { Artifact } from "./Artifact";

export class ChromaticStar extends Artifact {
  name = 'chromatic-star';

  pool = {
    'dominaria': Rarity.COMMON,
  }

  activatedAbility = conversionEffects.adaptiveConversion;
}
