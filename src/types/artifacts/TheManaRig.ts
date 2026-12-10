import { Rarity } from "../creatures/Creature";
import { destructionEffects } from '../effects/activated/DestructionEffects';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Artifact } from "./Artifact";

export class TheManaRig extends Artifact {
  name = 'the-mana-rig';

  pool = {
    'shiv': Rarity.BOSS,
  }

  teamEffects = [affinityAnthemEffects.affinityAnthemTeamAll];
  activatedAbility = destructionEffects.majorAdaptiveDestruction;
}
