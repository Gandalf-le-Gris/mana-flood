import type { BattleContext } from "@/types/BattleContext";
import { ActivatedEffect } from "./ActivatedEffect";

class ExtraTurnStrength {
  readonly value: number = 0;
  readonly name: string = "";
  readonly cooldown: number = 1;

  static NORMAL: ExtraTurnStrength = { value: 2, name: 'time-walk', cooldown: 20 };
  static MAJOR: ExtraTurnStrength = { value: 3, name: 'time-warp', cooldown: 30 };
}

class ExtraTurnEffect extends ActivatedEffect {
  readonly strength: ExtraTurnStrength;

  constructor(strength: ExtraTurnStrength) {
    super();
    this.id = strength.name;
    this.cooldown = strength.cooldown;
    this.strength = strength;
  }

  async execute(context: BattleContext): Promise<boolean> {
    await context.delayAllEnemies(this.strength.value);
    return true;
  }
}

export const extraTurnEffects = {
  timeWalk: new ExtraTurnEffect(ExtraTurnStrength.NORMAL),
  timeWarp: new ExtraTurnEffect(ExtraTurnStrength.MAJOR),
}
