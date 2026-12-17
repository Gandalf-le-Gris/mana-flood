import type { Color } from "../Color";
import { shuffleEffect } from '../effects/activated/ShuffleEffect';
import { battleStartArtifactDelayEffect } from '../effects/enemy/ArtifactDelayEffect';
import { battleStartCreatureDelayEffect } from '../effects/enemy/CreatureDelayEffect';
import { battleEndRechargeEffects } from '../effects/team/BattleEndRechargeEffects';
import { Creature, Rarity } from "./Creature";

export class HopeEnderCoatl extends Creature {
  name = 'hope-ender-coatl';
  colors = [] as Color[];

  hpModifier = .7;
  damageModifier = .6;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 4,
    B: 0,
    R: 0,
    G: 0,
    C: 12,
  };

  pool = {
    'blind-eternities': Rarity.UNCOMMON,
  };

  enemyEffects = [battleStartCreatureDelayEffect, battleStartArtifactDelayEffect];
  teamEffects = [battleEndRechargeEffects.randomCreatureRecharge, battleEndRechargeEffects.randomCreatureRecharge];
  activatedAbility = shuffleEffect;
}
