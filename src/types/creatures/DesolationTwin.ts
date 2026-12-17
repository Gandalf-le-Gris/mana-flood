import type { Color } from "../Color";
import { duplicationEffect } from '../effects/activated/DuplicationEffect';
import { lordEffect } from '../effects/enemy/LordEffect';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Creature, Rarity } from "./Creature";

export class DesolationTwin extends Creature {
  name = 'desolation-twin';
  colors = [] as Color[];

  hpModifier = .8;
  damageModifier = .8;
  speed = 2;

  colorAffinity = {
    W: 2,
    U: 2,
    B: 0,
    R: 0,
    G: 0,
    C: 16,
  };

  pool = {
    'blind-eternities': Rarity.RARE,
  };

  enemyEffects = [lordEffect];
  teamEffects = [affinityAnthemEffects.affinityAnthemConditionalCreatureColorColorless];
  activatedAbility = duplicationEffect;
}
