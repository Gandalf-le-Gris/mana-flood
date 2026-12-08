import type { Color } from "../Color";
import { craftingEffects } from '../effects/activated/CraftingEffects';
import { battleStartArtifactDelayEffect } from '../effects/enemy/ArtifactDelayEffect';
import { spellRechargeEffects } from '../effects/team/SpellRechargeEffects';
import { Creature, Rarity } from "./Creature";

export class SageOfLatNam extends Creature {
  name = 'sage-of-lat-nam';
  colors = ['U'] as Color[];

  hpModifier = .7;
  damageModifier = .8;
  speed = 2;

  colorAffinity = {
    W: 0,
    U: 8,
    B: 0,
    R: 4,
    G: 0,
    C: 4,
  };

  pool = {
    'tolaria': Rarity.UNCOMMON,
  };

  enemyEffects = [battleStartArtifactDelayEffect];
  teamEffects = [spellRechargeEffects.spellArtifactRecharge];
  activatedAbility = craftingEffects.minorArtifactCrafting;
}
