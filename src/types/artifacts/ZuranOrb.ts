import { Rarity } from "../creatures/Creature";
import { conversionHealEffect } from '../effects/team/ConversionHealEffect';
import { destructionHealEffect } from '../effects/team/DestructionHealEffect';
import { Artifact } from "./Artifact";

export class ZuranOrb extends Artifact {
  name = 'zuran-orb';

  pool = {
    'llanowar': Rarity.RARE,
  }

  teamEffects = [conversionHealEffect, destructionHealEffect];
}
