import { getColorName, type ExtendedColor } from '@/types/Color';
import { ActivatedEffect } from './ActivatedEffect';
import type { BattleContext } from '@/types/BattleContext';
import { CreatureUtils } from '@/utils/CreatureUtils';
import type { EventParams } from '@/utils/GameUtils';
import { OrbUtils } from '@/utils/OrbUtils';

class DestructionStrength {
  readonly value: number = 0;
  readonly name: string = "";
  readonly cooldown: number = 1;

  static MINOR: DestructionStrength = { value: 5, name: 'minor-destruction', cooldown: 3 };
  static NORMAL: DestructionStrength = { value: 10, name: 'destruction', cooldown: 5 };
  static MAJOR: DestructionStrength = { value: 15, name: 'major-destruction', cooldown: 6 };
}

class DestructionEffect extends ActivatedEffect {
  readonly strength: DestructionStrength;
  readonly color: ExtendedColor | undefined;

  constructor(color: ExtendedColor | undefined, strength: DestructionStrength) {
    super();
    this.id = `${strength.name}-${color ? getColorName(color) : 'any'}`;
    this.cooldown = strength.cooldown;
    this.strength = strength;
    this.color = color;
  }

  async execute(context: BattleContext): Promise<boolean> {
    return await context.destroyOrbs(this.strength.value, this.color);
  }
}

class AdaptiveDestructionEffect extends ActivatedEffect {
  readonly strength: DestructionStrength;

  constructor(strength: DestructionStrength) {
    super();
    this.id = `${strength.name}-adaptive`;
    this.cooldown = strength.cooldown + 1;
    this.strength = strength;
  }

  async execute(context: BattleContext, { sourceIndex }: EventParams): Promise<boolean> {
    switch (sourceIndex) {
      case 0:
        return await context.destroyOrbs(this.strength.value, 'W');
      case 1:
        return await context.destroyOrbs(this.strength.value, 'U');
      case 2:
        return await context.destroyOrbs(this.strength.value, 'B');
      case 3:
        return await context.destroyOrbs(this.strength.value, 'R');
      case 4:
        return await context.destroyOrbs(this.strength.value, 'G');
      default:
        return false;
    }
  }
}

class SmartDestructionEffect extends ActivatedEffect {
  readonly strength: DestructionStrength;

  constructor(strength: DestructionStrength) {
    super();
    this.id = `${strength.name}-smart`;
    this.cooldown = strength.cooldown + 1;
    this.strength = strength;
  }

  async execute(context: BattleContext): Promise<boolean> {
    return await context.destroyOrbs(this.strength.value, CreatureUtils.getBestEffectiveTeamAffinity(context.game));
  }
}

class FullDestructionEffect extends ActivatedEffect {
  readonly color: ExtendedColor;
  readonly cooldown = 7;

  constructor(color: ExtendedColor) {
    super();
    this.id = `full-destruction-${color ? getColorName(color) : 'any'}`;
    this.color = color;
  }

  async execute(context: BattleContext): Promise<boolean> {
    return await context.destroyOrbs(OrbUtils.BOARD_SIZE - OrbUtils.countColor(context.game, this.color), this.color);
  }
}

class SeismicShiftEffect extends ActivatedEffect {
  id = 'seismic-shift';
  cooldown = 15;
  async execute(context: BattleContext): Promise<boolean> {
    while (OrbUtils.countColor(context.game, 'R') < 10) {
      await context.destroyOrbs(10, 'R');
    }
    return true;
  }
}

export const destructionEffects = {
  minorWhiteDestruction: new DestructionEffect('W', DestructionStrength.MINOR),
  minorBlueDestruction: new DestructionEffect('U', DestructionStrength.MINOR),
  minorBlackDestruction: new DestructionEffect('B', DestructionStrength.MINOR),
  minorRedDestruction: new DestructionEffect('R', DestructionStrength.MINOR),
  minorGreenDestruction: new DestructionEffect('G', DestructionStrength.MINOR),
  minorColorlessDestruction: new DestructionEffect('C', DestructionStrength.MINOR),
  minorDestruction: new DestructionEffect(undefined, DestructionStrength.MINOR),
  minorAdaptiveDestruction: new AdaptiveDestructionEffect(DestructionStrength.MINOR),
  minorSmartDestruction: new SmartDestructionEffect(DestructionStrength.MINOR),
  whiteDestruction: new DestructionEffect('W', DestructionStrength.NORMAL),
  blueDestruction: new DestructionEffect('U', DestructionStrength.NORMAL),
  blackDestruction: new DestructionEffect('B', DestructionStrength.NORMAL),
  redDestruction: new DestructionEffect('R', DestructionStrength.NORMAL),
  greenDestruction: new DestructionEffect('G', DestructionStrength.NORMAL),
  colorlessDestruction: new DestructionEffect('C', DestructionStrength.NORMAL),
  destruction: new DestructionEffect(undefined, DestructionStrength.NORMAL),
  adaptiveDestruction: new AdaptiveDestructionEffect(DestructionStrength.NORMAL),
  smartDestruction: new SmartDestructionEffect(DestructionStrength.NORMAL),
  majorWhiteDestruction: new DestructionEffect('W', DestructionStrength.MAJOR),
  majorBlueDestruction: new DestructionEffect('U', DestructionStrength.MAJOR),
  majorBlackDestruction: new DestructionEffect('B', DestructionStrength.MAJOR),
  majorRedDestruction: new DestructionEffect('R', DestructionStrength.MAJOR),
  majorGreenDestruction: new DestructionEffect('G', DestructionStrength.MAJOR),
  majorColorlessDestruction: new DestructionEffect('C', DestructionStrength.MAJOR),
  majorDestruction: new DestructionEffect(undefined, DestructionStrength.MAJOR),
  majorAdaptiveDestruction: new AdaptiveDestructionEffect(DestructionStrength.MAJOR),
  majorSmartDestruction: new SmartDestructionEffect(DestructionStrength.MAJOR),
  fullWhiteDestruction: new FullDestructionEffect('W'),
  fullBlueDestruction: new FullDestructionEffect('U'),
  fullBlackDestruction: new FullDestructionEffect('B'),
  fullRedDestruction: new FullDestructionEffect('R'),
  fullGreenDestruction: new FullDestructionEffect('G'),
  fullColorlessDestruction: new FullDestructionEffect('C'),
  seismicShift: new SeismicShiftEffect(),
}
