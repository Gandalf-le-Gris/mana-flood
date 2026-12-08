import type { Color } from "../Color";
import { craftingEffects } from '../effects/activated/CraftingEffects';
import { spellDestructionEffects } from '../effects/shared/SpellDestructionEffects';
import { Creature, Rarity } from "./Creature";

export class Jhoira extends Creature {
  name = 'jhoira';
  colors = ['U', 'R'] as Color[];

  hpModifier = .7;
  damageModifier = .9;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 8,
    B: 0,
    R: 8,
    G: 0,
    C: 4,
  };

  pool = {
    'tolaria': Rarity.RARE,
    'shiv': Rarity.RARE,
  };

  enemyEffects = [spellDestructionEffects.majorAnyDestruction];
  teamEffects = [spellDestructionEffects.redDestruction];
  activatedAbility = craftingEffects.spellCrafting;
}
