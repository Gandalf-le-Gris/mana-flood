import type { BattleContext } from '@/types/BattleContext';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';

class DamageStrength {
  readonly teamValue: number = 0;
  readonly enemyValue: number = 0;
  readonly name: string = "";

  static MINOR: DamageStrength = { teamValue: 15, enemyValue: .1, name: 'battle-start-minor-damage' };
  static NORMAL: DamageStrength = { teamValue: 30, enemyValue: .2, name: 'battle-start-damage' };
  static MAJOR: DamageStrength = { teamValue: 50, enemyValue: .3, name: 'battle-start-major-damage' };
}

class TeamBattleStartDamageEffect extends Effect {
  trigger = EffectTrigger.BATTLE_START;

  readonly strength: DamageStrength;

  constructor(strength: DamageStrength) {
    super();
    this.id = `team.${strength.name}`;
    this.strength = strength;
  }

  effect = async (context: BattleContext) => {
    await context.damageEnemy(this.strength.teamValue);
  }
}

class EnemyBattleStartDamageEffect extends Effect {
  trigger = EffectTrigger.BATTLE_START;

  readonly strength: DamageStrength;

  constructor(strength: DamageStrength) {
    super();
    this.id = `enemy.${strength.name}`;
    this.strength = strength;
  }

  effect = async (context: BattleContext) => {
    const damage = Math.floor(context.game.hp * this.strength.enemyValue);
    if (damage)
      await context.damageTeam(damage);
  }
}

export const battleStartDamageEffects = {
  team: {
    normal: new TeamBattleStartDamageEffect(DamageStrength.NORMAL),
    major: new TeamBattleStartDamageEffect(DamageStrength.MAJOR),
  },
  enemy: {
    minor: new EnemyBattleStartDamageEffect(DamageStrength.MINOR),
    normal: new EnemyBattleStartDamageEffect(DamageStrength.NORMAL),
    major: new EnemyBattleStartDamageEffect(DamageStrength.MAJOR),
  }
}
