import type { Color } from "../Color";
import { proportionateEffects } from '../effects/activated/ProportionateEffects';
import { damageShieldEffects } from '../effects/enemy/DamageShieldEffects';
import { destructionLockEffect } from '../effects/enemy/DestructionLockEffect';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { conversionHealEffect } from '../effects/team/ConversionHealEffect';
import { Creature, Rarity } from "./Creature";

export class Shalai extends Creature {
  name = 'shalai';
  colors = ['W'] as Color[];

  hpModifier = 1.2;
  damageModifier = .8;
  speed = 2;

  colorAffinity = {
    W: 12,
    U: 0,
    B: 0,
    R: 0,
    G: 10,
    C: 0,
  };

  pool = {
    'llanowar': Rarity.BOSS,
  };

  enemyEffects = [destructionLockEffect, damageShieldEffects.major];
  teamEffects = [conversionHealEffect, affinityAnthemEffects.affinityAnthemConditionalFullHpGreen];
  activatedAbility = proportionateEffects.healGreen;
}
