import type { Color } from "../Color";
import { mindControlEffect } from '../effects/activated/MindControlEffect';
import { damageShieldEffects } from '../effects/enemy/DamageShieldEffects';
import { affinityEffects } from '../effects/shared/AffinityEffects';
import { delayEffects } from '../effects/shared/DelayEffects';
import { Creature, Rarity } from "./Creature";

export class Emrakul extends Creature {
  name = 'emrakul';
  colors = [] as Color[];

  hpModifier = 1;
  damageModifier = 1;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 3,
    B: 3,
    R: 4,
    G: 0,
    C: 15,
  };

  pool = {
    'blind-eternities': Rarity.BOSS,
  };

  enemyEffects = [damageShieldEffects.white, damageShieldEffects.blue, damageShieldEffects.black, damageShieldEffects.red, damageShieldEffects.green];
  teamEffects = [affinityEffects.colorlessGreaterAffinity, delayEffects.majorDelay];
  activatedAbility = mindControlEffect;
}
