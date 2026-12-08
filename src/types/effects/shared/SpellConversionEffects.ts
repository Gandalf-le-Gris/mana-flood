import { extendedColors, getColorName, type ExtendedColor } from '@/types/Color';
import type { BattleContext } from '@/types/BattleContext';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';
import { choice } from '@/utils/ArrayUtils';

class ConversionStrength {
  readonly value: number = 0;
  readonly name: string = "";

  static NORMAL: ConversionStrength = { value: 4, name: 'shared.spell-conversion' };
  static MAJOR: ConversionStrength = { value: 6, name: 'shared.spell-major-conversion' };
}

class SpellConversionEffect extends Effect {
  trigger = EffectTrigger.SPELL;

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

export const spellConversionEffects = {
  whiteConversion: new SpellConversionEffect('W', ConversionStrength.NORMAL),
  blueConversion: new SpellConversionEffect('U', ConversionStrength.NORMAL),
  blackConversion: new SpellConversionEffect('B', ConversionStrength.NORMAL),
  redConversion: new SpellConversionEffect('R', ConversionStrength.NORMAL),
  greenConversion: new SpellConversionEffect('G', ConversionStrength.NORMAL),
  colorlessConversion: new SpellConversionEffect('C', ConversionStrength.NORMAL),
  anyConversion: new SpellConversionEffect(null, ConversionStrength.NORMAL),
  majorWhiteConversion: new SpellConversionEffect('W', ConversionStrength.MAJOR),
  majorBlueConversion: new SpellConversionEffect('U', ConversionStrength.MAJOR),
  majorBlackConversion: new SpellConversionEffect('B', ConversionStrength.MAJOR),
  majorRedConversion: new SpellConversionEffect('R', ConversionStrength.MAJOR),
  majorGreenConversion: new SpellConversionEffect('G', ConversionStrength.MAJOR),
  majorColorlessConversion: new SpellConversionEffect('C', ConversionStrength.MAJOR),
  majorAnyConversion: new SpellConversionEffect(null, ConversionStrength.MAJOR),
}
