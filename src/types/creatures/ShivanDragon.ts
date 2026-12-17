import type { Color } from "../Color";
import { destructionEffects } from '../effects/activated/DestructionEffects';
import { firebreathingEffects } from '../effects/team/FirebreathingEffects';
import { Creature, Rarity } from "./Creature";

export class ShivanDragon extends Creature {
  name = 'shivan-dragon';
  colors = ['R'] as Color[];

  hpModifier = .6;
  damageModifier = 1;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 2,
    R: 16,
    G: 2,
    C: 0,
  };

  pool = {
    'shiv': Rarity.RARE,
  };

  enemyEffects = [firebreathingEffects.enemy.major.R];
  teamEffects = [firebreathingEffects.team.major];
  activatedAbility = destructionEffects.majorRedDestruction;
}
