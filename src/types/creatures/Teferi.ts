import type { Color } from "../Color";
import { extraTurnEffects } from '../effects/activated/ExtraTurnsEffects';
import { battleStartArtifactDelayEffect } from '../effects/enemy/ArtifactDelayEffect';
import { creatureLockEffect } from '../effects/enemy/CreatureLockEffect';
import { delayEffects } from '../effects/shared/DelayEffects';
import { delayImmunityEffects } from '../effects/shared/DelayImmunityEffects';
import { Creature, Rarity } from "./Creature";

export class Teferi extends Creature {
  name = 'teferi';
  colors = ['W', 'U'] as Color[];

  hpModifier = 1.3;
  damageModifier = .7;
  speed = 2;

  colorAffinity = {
    W: 10,
    U: 15,
    B: 0,
    R: 0,
    G: 0,
    C: 0,
  };

  pool = {
    'tolaria': Rarity.BOSS,
  };

  enemyEffects = [creatureLockEffect, battleStartArtifactDelayEffect];
  teamEffects = [delayEffects.delay, delayImmunityEffects.team];
  activatedAbility = extraTurnEffects.timeWalk;
}
