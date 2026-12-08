import { Rarity } from "../creatures/Creature";
import { turnEndConversionEffects } from '../effects/shared/TurnEndConversionEffects';
import { Artifact } from "./Artifact";

export class LotusBlossom extends Artifact {
  name = 'lotus-blossom';

  pool = {
    'dominaria': Rarity.COMMON,
  }

  teamEffects = [turnEndConversionEffects.anyConversion];
}
