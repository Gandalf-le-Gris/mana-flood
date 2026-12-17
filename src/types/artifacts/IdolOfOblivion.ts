import type { Color } from '../Color';
import { Rarity } from "../creatures/Creature";
import { eldraziEmergenceEffect } from '../effects/shared/EldraziEmergenceEffect';
import { Artifact } from "./Artifact";

export class IdolOfOblivion extends Artifact {
  name = 'idol-of-oblivion';
  colors = [] as Color[];

  pool = {
    'blind-eternities': Rarity.UNCOMMON,
  }

  teamEffects = [eldraziEmergenceEffect];
}
