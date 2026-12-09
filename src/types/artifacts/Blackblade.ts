import { Rarity } from "../creatures/Creature";
import { damageEffects } from '../effects/activated/DamageEffects';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Artifact } from "./Artifact";

export class Blackblade extends Artifact {
  name = 'blackblade';

  pool = {
    'urborg': Rarity.BOSS,
  }

  teamEffects = [affinityAnthemEffects.affinityAnthemTeamAll];
  activatedAbility = damageEffects.domainDamage;
}
