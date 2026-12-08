import { Rarity } from "../creatures/Creature";
import { craftingEffects } from '../effects/activated/CraftingEffects';
import { Artifact } from "./Artifact";

export class MemoryJar extends Artifact {
  name = 'memory-jar';

  pool = {
    'tolaria': Rarity.RARE,
  }

  activatedAbility = craftingEffects.memoryJar;
}
