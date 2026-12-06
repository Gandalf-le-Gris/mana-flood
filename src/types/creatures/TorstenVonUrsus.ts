import type { Color } from "../Color";
import { conversionEffects } from "../effects/activated/ConversionEffects";
import { lordEffect } from "../effects/enemy/LordEffect";
import { regenerateEffects } from "../effects/enemy/RegenerateEffect";
import { affinityAnthemEffects } from "../effects/shared/AffinityAnthemEffects";
import { Creature, Rarity } from "./Creature";

export class TorstenVonUrsus extends Creature {
  name = 'torsten-von-ursus';
  colors = ['G', 'W'] as Color[];

  hpModifier = 1;
  damageModifier = .7;
  speed = 3;

  colorAffinity = {
    W: 12,
    U: 0,
    B: 0,
    R: 0,
    G: 8,
    C: 0,
  };

  pool = {
    'new-benalia': Rarity.BOSS,
  };

  enemyEffects = [regenerateEffects.regenerateEnemies, lordEffect];
  teamEffects = [affinityAnthemEffects.minorAffinityAnthemTeamGreen, affinityAnthemEffects.affinityAnthemConditionalFullHpWhite];
  activatedAbility = conversionEffects.majorSmartConversion;

  summons = ['soldier', 'soldier'];
}
