import type { Color } from "../Color";
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { artifactHealingEffects } from '../effects/shared/ArtifactHealing';
import { Creature, Rarity } from "./Creature";

export class WindgraceAcolyte extends Creature {
  name = 'windgrace-acolyte';
  colors = ['B'] as Color[];

  hpModifier = 1;
  damageModifier = .5;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 8,
    R: 4,
    G: 4,
    C: 0,
  };

  pool = {
    'urborg': Rarity.UNCOMMON,
  };

  enemyEffects = [artifactHealingEffects.punish];
  teamEffects = [artifactHealingEffects.team];
  activatedAbility = conversionEffects.minorAdaptiveConversion;
}
