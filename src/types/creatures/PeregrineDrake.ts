import type { Color } from "../Color";
import { activatedRechargeArtifactEffects } from '../effects/activated/ActivatedArtifactRechargeEffects';
import { battleStartCreatureDelayEffect } from '../effects/enemy/CreatureDelayEffect';
import { battleEndRechargeEffects } from '../effects/team/BattleEndRechargeEffects';
import { Creature, Rarity } from "./Creature";

export class PeregrineDrake extends Creature {
  name = 'peregrine-drake';
  colors = ['U'] as Color[];

  hpModifier = .9;
  damageModifier = .6;
  speed = 1;

  colorAffinity = {
    W: 0,
    U: 10,
    B: 0,
    R: 2,
    G: 4,
    C: 0,
  };

  pool = {
    'tolaria': Rarity.UNCOMMON,
  };

  enemyEffects = [battleStartCreatureDelayEffect];
  teamEffects = [battleEndRechargeEffects.randomCreatureRecharge, battleEndRechargeEffects.randomArtifactRecharge];
  activatedAbility = activatedRechargeArtifactEffects.minorRechargeArtifactEffect;
}
