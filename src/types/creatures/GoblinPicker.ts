import type { Color } from "../Color";
import { craftingEffects } from '../effects/activated/CraftingEffects';
import { artifactDestructionEffect } from '../effects/shared/ArtifactDestructionEffect';
import { Creature, Rarity } from "./Creature";

export class GoblinPicker extends Creature {
  name = 'goblin-picker';
  colors = ['R'] as Color[];

  hpModifier = .8;
  damageModifier = .5;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 0,
    B: 0,
    R: 12,
    G: 0,
    C: 4,
  };

  pool = {
    'shiv': Rarity.UNCOMMON,
  };

  enemyEffects = [artifactDestructionEffect];
  teamEffects = [artifactDestructionEffect];
  activatedAbility = craftingEffects.minorArtifactCrafting;
}
