import type { Color } from "../Color";
import { reanimateEffect } from '../effects/activated/ReanimateEffect';
import { conversionLockEffect } from '../effects/enemy/ConversionLockEffect';
import { turnEndDestructionEffects } from '../effects/shared/TurnEndDestructionEffects';
import { matchDamageEffect } from '../effects/team/MatchDamageEffect';
import { Creature, Rarity } from "./Creature";

export class ItThatBetrays extends Creature {
  name = 'it-that-betrays';
  colors = [] as Color[];

  hpModifier = .9;
  damageModifier = .7;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 5,
    R: 0,
    G: 0,
    C: 15,
  };

  pool = {
    'blind-eternities': Rarity.RARE,
  };

  enemyEffects = [conversionLockEffect, turnEndDestructionEffects.majorColorlessDestruction];
  teamEffects = [matchDamageEffect];
  activatedAbility = reanimateEffect;
}
