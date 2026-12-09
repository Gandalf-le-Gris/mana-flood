import { Rarity } from "../creatures/Creature";
import { attackedRevengeEffect } from '../effects/team/AttackedRevengeEffect';
import { Artifact } from "./Artifact";

export class StuffyDoll extends Artifact {
  name = 'stuffy-doll';

  pool = {
    'urborg': Rarity.RARE,
  }

  teamEffects = [attackedRevengeEffect];
}
