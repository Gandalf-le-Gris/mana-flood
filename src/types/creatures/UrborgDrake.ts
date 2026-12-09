import type { Color } from "../Color";
import { sacrificeDamageEffects } from '../effects/activated/SacrificeDamageEffects';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Creature, Rarity } from "./Creature";

export class UrborgDrake extends Creature {
  name = 'urborg-drake';
  colors = ['U', 'B'] as Color[];

  hpModifier = .5;
  damageModifier = .8;
  speed = 1;

  colorAffinity = {
    W: 0,
    U: 7,
    B: 7,
    R: 0,
    G: 0,
    C: 0,
  };

  pool = {
    'urborg': Rarity.UNCOMMON,
  };

  enemyEffects = [affinityAnthemEffects.dislikeAffinityAnthemTeamGreen];
  teamEffects = [affinityAnthemEffects.minorAffinityAnthemNeighborsBlack];
  activatedAbility = sacrificeDamageEffects.minorSacrificeDamage;
}
