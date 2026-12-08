import { Rarity } from "../creatures/Creature";
import { thinkTwiceEffects } from '../effects/activated/ThinkTwiceEffect';
import { Artifact } from "./Artifact";

export class UrzasBlueprints extends Artifact {
  name = 'urza-s-blueprints';

  pool = {
    'tolaria': Rarity.UNCOMMON,
  }

  activatedAbility = thinkTwiceEffects.idea;
}
