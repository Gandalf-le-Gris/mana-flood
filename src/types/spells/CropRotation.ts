import type { Color } from '../Color';
import { Rarity } from '../creatures/Creature';
import { destructionConversionFusedEffects } from '../effects/activated/DestructionConversionFusedEffects';
import { Spell } from './Spell';

export class CropRotation extends Spell {
  name = 'crop-rotation';
  colors = ['G'] as Color[];
  pool = {
    'llanowar': Rarity.COMMON,
  };
  activatedAbility = destructionConversionFusedEffects.balanceDestructionConversion;
}
