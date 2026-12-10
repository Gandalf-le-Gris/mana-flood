import type { Color } from '../Color';
import { Rarity } from "../creatures/Creature";
import { turnEndDestructionEffects } from '../effects/shared/TurnEndDestructionEffects';
import { Artifact } from "./Artifact";

export class BloodstoneCameo extends Artifact {
  name = 'bloodstone-cameo';
  colors = ['B', 'R'] as Color[];

  pool = {
    'shiv': Rarity.COMMON,
  }

  teamEffects = [turnEndDestructionEffects.blackDestruction, turnEndDestructionEffects.redDestruction];
}
