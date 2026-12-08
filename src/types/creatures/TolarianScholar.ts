import type { Color } from "../Color";
import { craftingEffects } from '../effects/activated/CraftingEffects';
import { affinityEffects } from '../effects/shared/AffinityEffects';
import { Creature, Rarity } from "./Creature";

export class TolarianScholar extends Creature {
  name = 'tolarian-scholar';
  colors = ['U'] as Color[];

  hpModifier = .5;
  damageModifier = .5;
  speed = 3;

  colorAffinity = {
    W: 2,
    U: 8,
    B: 0,
    R: 2,
    G: 0,
    C: 0,
  };

  pool = {
    'tolaria': Rarity.COMMON,
  };

  enemyEffects = [affinityEffects.blueAffinity];
  activatedAbility = craftingEffects.minorSpellCrafting;
}
