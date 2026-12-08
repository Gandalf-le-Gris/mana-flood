import type { Color } from "../Color";
import { craftingEffects } from '../effects/activated/CraftingEffects';
import { spellLockEffect } from '../effects/enemy/SpellLockEffect';
import { affinityAnthemEffects } from '../effects/shared/AffinityAnthemEffects';
import { spellConversionEffects } from '../effects/shared/SpellConversionEffects';
import { Creature, Rarity } from "./Creature";

export class Barrin extends Creature {
  name = 'barrin';
  colors = ['U'] as Color[];

  hpModifier = 1;
  damageModifier = 1;
  speed = 2;

  colorAffinity = {
    W: 3,
    U: 20,
    B: 2,
    R: 0,
    G: 0,
    C: 0,
  };

  pool = {
    'tolaria': Rarity.BOSS,
  };

  enemyEffects = [spellLockEffect, affinityAnthemEffects.dislikeAffinityAnthemTeamBlack, affinityAnthemEffects.dislikeAffinityAnthemTeamRed];
  teamEffects = [spellConversionEffects.majorBlueConversion];
  activatedAbility = craftingEffects.majorSpellCrafting;
}
