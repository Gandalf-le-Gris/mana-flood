import type { Color } from "../Color";
import { conversionEffects } from '../effects/activated/ConversionEffects';
import { regenerateEffects } from '../effects/enemy/RegenerateEffect';
import { offensiveHealEffects } from '../effects/team/OffensiveHealEffects';
import { Creature, Rarity } from "./Creature";

export class SanctumPrelate extends Creature {
  name = 'sanctum-prelate';
  colors = ['W'] as Color[];

  hpModifier = .7;
  damageModifier = .6;
  speed = 2;

  colorAffinity = {
    W: 12,
    U: 2,
    B: 0,
    R: 0,
    G: 2,
    C: 0,
  };

  pool = {
    'new-benalia': Rarity.UNCOMMON,
  };
  
  enemyEffects = [regenerateEffects.regenerateEnemies];
  teamEffects = [offensiveHealEffects.heal];
  activatedAbility = conversionEffects.whiteConversion;
}
