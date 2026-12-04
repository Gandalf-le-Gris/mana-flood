import type { BattleContext } from '@/types/BattleContext';
import { getColorName, type ExtendedColor } from '@/types/Color';
import { ActivatedEffect } from './ActivatedEffect';

class DestructionConversionFusedEffect extends ActivatedEffect {
  readonly color: ExtendedColor;

  constructor(color: ExtendedColor) {
    super();
    this.id = `destruction-conversion-${getColorName(color)}`;
    this.cooldown = 4;
    this.color = color;
  }

  async execute(context: BattleContext): Promise<boolean> {
    return (await context.destroyOrbs(8, this.color))
      && (await context.convertOrbs(3, this.color));
  }
}

export const destructionConversionFusedEffects = {
  whiteDestructionConversion: new DestructionConversionFusedEffect('W'),
  blueDestructionConversion: new DestructionConversionFusedEffect('U'),
  blackDestructionConversion: new DestructionConversionFusedEffect('B'),
  redDestructionConversion: new DestructionConversionFusedEffect('R'),
  greenDestructionConversion: new DestructionConversionFusedEffect('G'),
  colorlessDestructionConversion: new DestructionConversionFusedEffect('C'),
}
