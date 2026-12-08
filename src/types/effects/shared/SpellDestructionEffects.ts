import { extendedColors, getColorName, type ExtendedColor } from '@/types/Color';
import type { BattleContext } from '@/types/BattleContext';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';
import { choice } from '@/utils/ArrayUtils';

class DestructionStrength {
  readonly value: number = 0;
  readonly name: string = "";

  static NORMAL: DestructionStrength = { value: 8, name: 'shared.spell-destruction' };
  static MAJOR: DestructionStrength = { value: 12, name: 'shared.spell-major-destruction' };
}

class SpellDestructionEffect extends Effect {
  trigger = EffectTrigger.SPELL;

  readonly strength: DestructionStrength;
  readonly color: ExtendedColor | null;

  constructor(color: ExtendedColor | null, strength: DestructionStrength) {
    super();
    this.id = `${strength.name}-${color ? getColorName(color) : 'any'}`;
    this.strength = strength;
    this.color = color;
  }

  effect = async (context: BattleContext) => {
    await context.destroyOrbs(this.strength.value, this.color ?? choice(extendedColors));
  }
}

export const spellDestructionEffects = {
  whiteDestruction: new SpellDestructionEffect('W', DestructionStrength.NORMAL),
  blueDestruction: new SpellDestructionEffect('U', DestructionStrength.NORMAL),
  blackDestruction: new SpellDestructionEffect('B', DestructionStrength.NORMAL),
  redDestruction: new SpellDestructionEffect('R', DestructionStrength.NORMAL),
  greenDestruction: new SpellDestructionEffect('G', DestructionStrength.NORMAL),
  colorlessDestruction: new SpellDestructionEffect('C', DestructionStrength.NORMAL),
  anyDestruction: new SpellDestructionEffect(null, DestructionStrength.NORMAL),
  majorWhiteDestruction: new SpellDestructionEffect('W', DestructionStrength.MAJOR),
  majorBlueDestruction: new SpellDestructionEffect('U', DestructionStrength.MAJOR),
  majorBlackDestruction: new SpellDestructionEffect('B', DestructionStrength.MAJOR),
  majorRedDestruction: new SpellDestructionEffect('R', DestructionStrength.MAJOR),
  majorGreenDestruction: new SpellDestructionEffect('G', DestructionStrength.MAJOR),
  majorColorlessDestruction: new SpellDestructionEffect('C', DestructionStrength.MAJOR),
  majorAnyDestruction: new SpellDestructionEffect(null, DestructionStrength.MAJOR),
}
