import type { Color } from "../Color";
import { destructionEffects } from '../effects/activated/DestructionEffects';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { Creature, Rarity } from "./Creature";

export class Traxos extends Creature {
  name = 'traxos';
  colors = [] as Color[];

  hpModifier = 1;
  damageModifier = 1.5;
  speed = 4;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 0,
    R: 0,
    G: 0,
    C: 0,
  };

  pool = {
    'dominaria': Rarity.RARE,
  };

  enemyEffects = [affinityAnthemEffects.majorAffinityAnthemTeamColorless];
  teamEffects = [affinityAnthemEffects.traxos];
  activatedAbility = destructionEffects.majorColorlessDestruction;
}
