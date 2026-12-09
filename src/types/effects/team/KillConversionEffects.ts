import { extendedColors, getColorName, type ExtendedColor } from '@/types/Color';
import type { BattleContext } from '@/types/BattleContext';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';
import { choice } from '@/utils/ArrayUtils';

class ConversionStrength {
  readonly value: number = 0;
  readonly name: string = "";

  static NORMAL: ConversionStrength = { value: 3, name: 'team.kill-conversion' };
  static MAJOR: ConversionStrength = { value: 5, name: 'team.kill-major-conversion' };
}

class KillConversionEffect extends Effect {
  trigger = EffectTrigger.KILL;

  readonly strength: ConversionStrength;
  readonly color: ExtendedColor | null;

  constructor(color: ExtendedColor | null, strength: ConversionStrength) {
    super();
    this.id = `${strength.name}-${color ? getColorName(color) : 'any'}`;
    this.strength = strength;
    this.color = color;
  }

  effect = async (context: BattleContext) => {
    await context.convertOrbs(this.strength.value, this.color ?? choice(extendedColors));
  }
}

export const killConversionEffects = {
  whiteConversion: new KillConversionEffect('W', ConversionStrength.NORMAL),
  blueConversion: new KillConversionEffect('U', ConversionStrength.NORMAL),
  blackConversion: new KillConversionEffect('B', ConversionStrength.NORMAL),
  redConversion: new KillConversionEffect('R', ConversionStrength.NORMAL),
  greenConversion: new KillConversionEffect('G', ConversionStrength.NORMAL),
  colorlessConversion: new KillConversionEffect('C', ConversionStrength.NORMAL),
  anyConversion: new KillConversionEffect(null, ConversionStrength.NORMAL),
  majorWhiteConversion: new KillConversionEffect('W', ConversionStrength.MAJOR),
  majorBlueConversion: new KillConversionEffect('U', ConversionStrength.MAJOR),
  majorBlackConversion: new KillConversionEffect('B', ConversionStrength.MAJOR),
  majorRedConversion: new KillConversionEffect('R', ConversionStrength.MAJOR),
  majorGreenConversion: new KillConversionEffect('G', ConversionStrength.MAJOR),
  majorColorlessConversion: new KillConversionEffect('C', ConversionStrength.MAJOR),
  majorAnyConversion: new KillConversionEffect(null, ConversionStrength.MAJOR),
}
