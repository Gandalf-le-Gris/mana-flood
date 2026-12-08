import type { Color } from "../Color";
import { extraTurnEffects } from '../effects/activated/ExtraTurnsEffects';
import { spellLockEffect } from '../effects/enemy/SpellLockEffect';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { delayImmunityEffects } from '../effects/shared/DelayImmunityEffects';
import { Creature, Rarity } from "./Creature";

export class Ertai extends Creature {
  name = 'ertai';
  colors = ['U'] as Color[];

  hpModifier = .6;
  damageModifier = 1;
  speed = 3;

  colorAffinity = {
    W: 4,
    U: 10,
    B: 4,
    R: 0,
    G: 0,
    C: 0,
  };

  pool = {
    'tolaria': Rarity.RARE,
  };

  enemyEffects = [spellLockEffect, delayImmunityEffects.enemy];
  teamEffects = [affinityAnthemEffects.minorAffinityAnthemNeighborsBlack, delayImmunityEffects.team];
  activatedAbility = extraTurnEffects.stitchInTime;
}
