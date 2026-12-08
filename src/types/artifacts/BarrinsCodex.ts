import { Rarity } from "../creatures/Creature";
import { craftingEffects } from '../effects/activated/CraftingEffects';
import { spellConversionEffects } from '../effects/shared/SpellConversionEffects';
import { spellRechargeEffects } from '../effects/team/SpellRechargeEffects';
import { Artifact } from "./Artifact";

export class BarrinsCodex extends Artifact {
  name = 'barrin-s-codex';

  pool = {
    'dominaria': Rarity.BOSS,
  }

  teamEffects = [spellConversionEffects.blueConversion, spellRechargeEffects.spellCreatureRecharge];
  activatedAbility = craftingEffects.spellCrafting;
}
