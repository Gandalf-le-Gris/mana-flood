import { getColorName, type ExtendedColor } from '@/types/Color';
import { ActivatedEffect } from './ActivatedEffect';
import type { BattleContext } from '@/types/BattleContext';
import type { EventParams } from '@/utils/GameUtils';
import { CreatureUtils } from '@/utils/CreatureUtils';
import { OrbUtils } from '@/utils/OrbUtils';

class ConversionStrength {
  readonly value: number = 0;
  readonly name: string = "";
  readonly cooldown: number = 1;

  static MINOR: ConversionStrength = { value: 3, name: 'minor-convert', cooldown: 3 };
  static NORMAL: ConversionStrength = { value: 6, name: 'convert', cooldown: 5 };
  static MAJOR: ConversionStrength = { value: 12, name: 'major-convert', cooldown: 8 };
  static FULL: ConversionStrength = { value: 30, name: 'full-convert', cooldown: 20 };
}

class ConversionEffect extends ActivatedEffect {
  readonly strength: ConversionStrength;
  readonly color: ExtendedColor;

  constructor(color: ExtendedColor, strength: ConversionStrength) {
    super();
    this.id = `${strength.name}-${getColorName(color)}`;
    this.cooldown = strength.cooldown;
    this.strength = strength;
    this.color = color;
  }

  async execute(context: BattleContext): Promise<boolean> {
    return await context.convertOrbs(this.strength.value, this.color);
  }
}

class AdaptiveConversionEffect extends ActivatedEffect {
  readonly strength: ConversionStrength;

  constructor(strength: ConversionStrength) {
    super();
    this.id = `${strength.name}-adaptive`;
    this.cooldown = strength.cooldown + 1;
    this.strength = strength;
  }

  async execute(context: BattleContext, { sourceIndex }: EventParams): Promise<boolean> {
    switch (sourceIndex) {
      case 0:
        return await context.convertOrbs(this.strength.value, 'W');
      case 1:
        return await context.convertOrbs(this.strength.value, 'U');
      case 2:
        return await context.convertOrbs(this.strength.value, 'B');
      case 3:
        return await context.convertOrbs(this.strength.value, 'R');
      case 4:
        return await context.convertOrbs(this.strength.value, 'G');
      default:
        return false;
    }
  }
}

class SmartConversionEffect extends ActivatedEffect {
  readonly strength: ConversionStrength;

  constructor(strength: ConversionStrength) {
    super();
    this.id = `${strength.name}-smart`;
    this.cooldown = strength.cooldown + 1;
    this.strength = strength;
  }

  async execute(context: BattleContext): Promise<boolean> {
    return await context.convertOrbs(this.strength.value, CreatureUtils.getBestEffectiveTeamAffinity(context.game));
  }
}

class AwakenTheWoodsEffect extends ActivatedEffect {
  id = 'awaken-the-woods';
  cooldown = 15;
  async execute(context: BattleContext): Promise<boolean> {
    await context.convertOrbs(15, 'G');
    for (let i = 0; i < OrbUtils.countColor(context.game, 'G'); i++)
      await context.damageAllEnemies(15, 'G');
    return true;
  }
}

export const conversionEffects = {
  minorWhiteConversion: new ConversionEffect('W', ConversionStrength.MINOR),
  minorBlueConversion: new ConversionEffect('U', ConversionStrength.MINOR),
  minorBlackConversion: new ConversionEffect('B', ConversionStrength.MINOR),
  minorRedConversion: new ConversionEffect('R', ConversionStrength.MINOR),
  minorGreenConversion: new ConversionEffect('G', ConversionStrength.MINOR),
  minorColorlessConversion: new ConversionEffect('C', ConversionStrength.MINOR),
  minorAdaptiveConversion: new AdaptiveConversionEffect(ConversionStrength.MINOR),
  minorSmartConversion: new SmartConversionEffect(ConversionStrength.MINOR),
  whiteConversion: new ConversionEffect('W', ConversionStrength.NORMAL),
  blueConversion: new ConversionEffect('U', ConversionStrength.NORMAL),
  blackConversion: new ConversionEffect('B', ConversionStrength.NORMAL),
  redConversion: new ConversionEffect('R', ConversionStrength.NORMAL),
  greenConversion: new ConversionEffect('G', ConversionStrength.NORMAL),
  colorlessConversion: new ConversionEffect('C', ConversionStrength.NORMAL),
  adaptiveConversion: new AdaptiveConversionEffect(ConversionStrength.NORMAL),
  smartConversion: new SmartConversionEffect(ConversionStrength.NORMAL),
  majorWhiteConversion: new ConversionEffect('W', ConversionStrength.MAJOR),
  majorBlueConversion: new ConversionEffect('U', ConversionStrength.MAJOR),
  majorBlackConversion: new ConversionEffect('B', ConversionStrength.MAJOR),
  majorRedConversion: new ConversionEffect('R', ConversionStrength.MAJOR),
  majorGreenConversion: new ConversionEffect('G', ConversionStrength.MAJOR),
  majorColorlessConversion: new ConversionEffect('C', ConversionStrength.MAJOR),
  majorAdaptiveConversion: new AdaptiveConversionEffect(ConversionStrength.MAJOR),
  majorSmartConversion: new SmartConversionEffect(ConversionStrength.MAJOR),
  fullWhiteConversion: new ConversionEffect('W', ConversionStrength.FULL),
  fullBlueConversion: new ConversionEffect('U', ConversionStrength.FULL),
  fullBlackConversion: new ConversionEffect('B', ConversionStrength.FULL),
  fullRedConversion: new ConversionEffect('R', ConversionStrength.FULL),
  fullGreenConversion: new ConversionEffect('G', ConversionStrength.FULL),
  fullColorlessConversion: new ConversionEffect('C', ConversionStrength.FULL),
  fullAdaptiveConversion: new AdaptiveConversionEffect(ConversionStrength.FULL),
  fullSmartConversion: new SmartConversionEffect(ConversionStrength.FULL),
  awakenTheWoods: new AwakenTheWoodsEffect(),
}
