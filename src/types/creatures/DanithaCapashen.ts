import type { Color } from "../Color";
import { craftingEffects } from "../effects/activated/CraftingEffects";
import { artifactHealingEffects } from "../effects/shared/ArtifactHealing";
import { Creature, Rarity } from "./Creature";

export class DanithaCapashen extends Creature {
  name = 'danitha-capashen';
  colors = ['W'] as Color[];

  hpModifier = .8;
  damageModifier = .8;
  speed = 1;

  colorAffinity = {
    W: 14,
    U: 0,
    B: 0,
    R: 0,
    G: 6,
    C: 0,
  };

  pool = {
    'new-benalia': Rarity.RARE,
  };

  enemyEffects = [artifactHealingEffects.enemy];
  teamEffects = [artifactHealingEffects.team];
  activatedAbility = craftingEffects.minorArtifactCrafting;
}
