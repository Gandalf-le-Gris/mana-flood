import type { Color } from "../Color";
import { executionEffects } from '../effects/activated/ExecutionEffects';
import { damageAmplificationEffects } from '../effects/enemy/DamageAmplificationEffects';
import { affinityEffects } from '../effects/shared/AffinityEffects';
import { turnEndConversionEffects } from '../effects/shared/TurnEndConversionEffects';
import { firebreathingEffects } from '../effects/team/FirebreathingEffects';
import { Creature, Rarity } from "./Creature";

export class Ulamog extends Creature {
  name = 'ulamog';
  colors = [] as Color[];

  hpModifier = .9;
  damageModifier = 1.1;
  speed = 2;

  colorAffinity = {
    W: 2,
    U: 0,
    B: 0,
    R: 2,
    G: 3,
    C: 18,
  };

  pool = {
    'blind-eternities': Rarity.BOSS,
  };

  enemyEffects = [firebreathingEffects.enemy.major.C, turnEndConversionEffects.majorColorlessConversion, affinityEffects.colorlessGreaterAffinity];
  teamEffects = [affinityEffects.colorlessGreaterAffinity, damageAmplificationEffects.colorless];
  activatedAbility = executionEffects.execution;
}
