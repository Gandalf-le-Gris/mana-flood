import type { Color } from "../Color";
import { craftingEffects } from '../effects/activated/CraftingEffects';
import { affinityEffects } from '../effects/shared/AffinityEffects';
import { spellConversionEffects } from '../effects/shared/SpellConversionEffects';
import { Creature, Rarity } from "./Creature";

export class AcademyLoremaster extends Creature {
  name = 'academy-loremaster';
  colors = ['U'] as Color[];

  hpModifier = .8;
  damageModifier = .5;
  speed = 3;

  colorAffinity = {
    W: 2,
    U: 12,
    B: 0,
    R: 0,
    G: 0,
    C: 2,
  };

  pool = {
    'tolaria': Rarity.UNCOMMON,
  };

  enemyEffects = [affinityEffects.blueGreaterAffinity];
  teamEffects = [spellConversionEffects.blueConversion];
  activatedAbility = craftingEffects.spellCrafting;
}
