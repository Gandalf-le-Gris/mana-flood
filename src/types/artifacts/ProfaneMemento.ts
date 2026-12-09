import { Rarity } from "../creatures/Creature";
import { killConversionEffects } from '../effects/team/KillConversionEffects';
import { Artifact } from "./Artifact";

export class ProfaneMemento extends Artifact {
  name = 'profane-memento';

  pool = {
    'urborg': Rarity.COMMON,
  }

  teamEffects = [killConversionEffects.blackConversion];
}
