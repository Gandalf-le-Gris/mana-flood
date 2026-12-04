import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { destructionConversionFusedEffects } from '../effects/activated/DestructionConversionFusedEffects';
import { Spell } from './Spell';

export class SplittingThePowerstone extends Spell {
  name = 'splitting-the-powerstone';
  colors = [] as Color[];
  pool = {
    'dominaria': Rarity.COMMON,
  };
  activatedAbility = destructionConversionFusedEffects.colorlessDestructionConversion;
}
