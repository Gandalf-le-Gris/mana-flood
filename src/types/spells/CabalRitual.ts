import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { sacrificeEffects } from '../effects/activated/SacrificeEffects';
import { Spell } from './Spell';

export class CabalRitual extends Spell {
  name = 'cabal-ritual';
  colors = ['B'] as Color[];
  pool = {
    'urborg': Rarity.BOSS,
  };
  activatedAbility = sacrificeEffects.grandSacrifice;
}
