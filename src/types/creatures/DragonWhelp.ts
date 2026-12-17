import type { Color } from "../Color";
import { destructionEffects } from '../effects/activated/DestructionEffects';
import { firebreathingEffects } from '../effects/team/FirebreathingEffects';
import { Creature, Rarity } from "./Creature";

export class DragonWhelp extends Creature {
  name = 'dragon-whelp';
  colors = ['R'] as Color[];

  hpModifier = .7;
  damageModifier = .6;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 0,
    R: 14,
    G: 2,
    C: 0,
  };

  pool = {
    'shiv': Rarity.UNCOMMON,
  };

  enemyEffects = [firebreathingEffects.enemy.normal.R];
  teamEffects = [firebreathingEffects.team.normal];
  activatedAbility = destructionEffects.redDestruction;
}
