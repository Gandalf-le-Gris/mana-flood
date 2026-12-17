import type { BattleContext } from '@/types/BattleContext';
import { ActivatedEffect } from './ActivatedEffect';
import { extendedColors } from '@/types/Color';
import { OrbUtils } from '@/utils/OrbUtils';
import { CreatureUtils } from '@/utils/CreatureUtils';
import { buildCreature } from '@/types/creatures/creatures';

class DamageStrength {
  readonly value: number = 0;
  readonly name: string = "";
  readonly cooldown: number = 1;

  static MINOR: DamageStrength = { value: 50, name: 'minor-damage', cooldown: 3 };
  static NORMAL: DamageStrength = { value: 100, name: 'damage', cooldown: 4 };
  static MAJOR: DamageStrength = { value: 150, name: 'major-damage', cooldown: 5 };
}

class DamageEffect extends ActivatedEffect {
  readonly strength: DamageStrength;

  constructor(strength: DamageStrength) {
    super();
    this.id = strength.name;
    this.cooldown = strength.cooldown;
    this.strength = strength;
  }

  async execute(context: BattleContext): Promise<boolean> {
    await context.damageEnemy(this.strength.value);
    return true;
  }
}

class DomainDamageEffect extends ActivatedEffect {
  id = 'damage-domain';
  cooldown = 6;
  async execute(context: BattleContext): Promise<boolean> {
    for (const c of extendedColors) {
      if (OrbUtils.countColor(context.game, c) >= 4) {
        await context.damageEnemy(30, c);
      }
    }
    return true;
  }
}

class FirebreathingDamageEffect extends ActivatedEffect {
  id = 'damage-firebreathing';
  cooldown = 5;
  async execute(context: BattleContext): Promise<boolean> {
    const damages = context.game.team.map((c, i) => c ? CreatureUtils.getDamage(buildCreature(c), 'R', 1, i, context.game) : 0);
    const damage = Math.round(10 * Math.max(...damages));
    await context.damageEnemy(damage, 'R');
    return true;
  }
}

class StampedeDamageEffect extends ActivatedEffect {
  id = 'damage-stampede';
  cooldown = 5;
  async execute(context: BattleContext): Promise<boolean> {
    for (let i = 0; i < context.game.team.length; i++) {
      const creature = context.game.team[i] ? buildCreature(context.game.team[i]!) : null;
      if (creature) {
        const damages = {
          G: CreatureUtils.getDamage(creature, 'G', 1, i, context.game),
          C: CreatureUtils.getDamage(creature, 'C', 1, i, context.game),
        };
        if (damages.G > damages.C) {
          await context.damageEnemy(Math.round(2 * damages.G), 'G');
        } else {
          await context.damageEnemy(Math.round(2 * damages.C), 'C');
        }
      }
    }
    return true;
  }
}

class ImmolatingGyreEffect extends ActivatedEffect {
  id = 'immolating-gyre';
  cooldown = 15;
  async execute(context: BattleContext): Promise<boolean> {
    while (OrbUtils.countColor(context.game, 'R')) {
      await context.damageAllEnemies(100);
      await context.destroyOrbs(3, undefined, 'R');
    }
    return true;
  }
}

export const damageEffects = {
  minorDamage: new DamageEffect(DamageStrength.MINOR),
  damage: new DamageEffect(DamageStrength.NORMAL),
  majorDamage: new DamageEffect(DamageStrength.MAJOR),
  domainDamage: new DomainDamageEffect(),
  firebreathingDamage: new FirebreathingDamageEffect(),
  stampedeDamage: new StampedeDamageEffect(),
  immolatingGyre: new ImmolatingGyreEffect(),
}
