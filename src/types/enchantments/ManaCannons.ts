import type { Color } from "../Color";
import { Rarity } from "../creatures/Creature";
import { spellDestructionEffects } from '../effects/shared/SpellDestructionEffects';
import { destructionDamageEffect } from '../effects/team/DestructionDamageEffect';
import { Enchantment } from "./Enchantment";

export class ManaCannons extends Enchantment {
  name = 'mana-cannons';
  colors = ['R'] as Color[];

  pool = {
    'shiv': Rarity.RARE,
  }

  teamEffects = [spellDestructionEffects.majorRedDestruction, destructionDamageEffect];
}
