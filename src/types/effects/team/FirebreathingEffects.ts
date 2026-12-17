import type { BattleContext } from '@/types/BattleContext';
import { buildCreature } from '@/types/creatures/creatures';
import { CreatureUtils } from '@/utils/CreatureUtils';
import type { EventParams } from '@/utils/GameUtils';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';
import { getColorName, type ExtendedColor } from '@/types/Color';

class FirebreathingStrength {
  readonly name: string = '';
  readonly teamValue: number = 0;
  readonly enemyValue: number = 0;

  static NORMAL: FirebreathingStrength = { teamValue: 2, enemyValue: 25, name: 'firebreathing' };
  static MAJOR: FirebreathingStrength = { teamValue: 4, enemyValue: 50, name: 'major-firebreathing' };
}

class TeamFirebreathingEffect extends Effect {
  trigger = EffectTrigger.MATCH;

  readonly strength: FirebreathingStrength;

  constructor(strength: FirebreathingStrength) {
    super();
    this.id = `team.${strength.name}`;
    this.strength = strength;
  }

  effect = async (context: BattleContext, { match, sourceIndex }: EventParams) => {
    if (match?.color === 'R' && sourceIndex != undefined && context.game.team[sourceIndex]) {
      const damage = Math.round(this.strength.teamValue * CreatureUtils.getDamage(buildCreature(context.game.team[sourceIndex]), 'R', 1, sourceIndex, context.game));
      await context.damageEnemy(damage, 'R');
    }
  };
}

class EnchantmentFirebreathingEffect extends Effect {
  trigger = EffectTrigger.MATCH;
  id = 'team.enchantment-firebreathing';

  effect = async (context: BattleContext, { match }: EventParams) => {
    if (match?.color === 'R') {
      const damages = context.game.team.map((c, i) => c ? CreatureUtils.getDamage(buildCreature(c), 'R', 1, i, context.game) : 0);
      const damage = Math.round(FirebreathingStrength.NORMAL.teamValue * Math.max(...damages));
      await context.damageEnemy(damage, 'R');
    }
  };
}

class EnemyFirebreathingEffect extends Effect {
  trigger = EffectTrigger.MATCH;

  readonly strength: FirebreathingStrength;
  readonly color: ExtendedColor;

  constructor(strength: FirebreathingStrength, color: ExtendedColor) {
    super();
    this.id = `enemy.${strength.name}-${getColorName(color)}`;
    this.strength = strength;
    this.color = color;
  }

  effect = async (context: BattleContext, { match }: EventParams) => {
    if (match?.color === this.color) {
      await context.damageTeam(this.strength.enemyValue);
    }
  };
}

export const firebreathingEffects = {
  team: {
    normal: new TeamFirebreathingEffect(FirebreathingStrength.NORMAL),
    major: new TeamFirebreathingEffect(FirebreathingStrength.MAJOR),
  },
  enemy: {
    normal: {
      W: new EnemyFirebreathingEffect(FirebreathingStrength.NORMAL, 'W'),
      U: new EnemyFirebreathingEffect(FirebreathingStrength.NORMAL, 'U'),
      B: new EnemyFirebreathingEffect(FirebreathingStrength.NORMAL, 'B'),
      R: new EnemyFirebreathingEffect(FirebreathingStrength.NORMAL, 'R'),
      G: new EnemyFirebreathingEffect(FirebreathingStrength.NORMAL, 'G'),
      C: new EnemyFirebreathingEffect(FirebreathingStrength.NORMAL, 'C'),
    },
    major: {
      W: new EnemyFirebreathingEffect(FirebreathingStrength.MAJOR, 'W'),
      U: new EnemyFirebreathingEffect(FirebreathingStrength.MAJOR, 'U'),
      B: new EnemyFirebreathingEffect(FirebreathingStrength.MAJOR, 'B'),
      R: new EnemyFirebreathingEffect(FirebreathingStrength.MAJOR, 'R'),
      G: new EnemyFirebreathingEffect(FirebreathingStrength.MAJOR, 'G'),
      C: new EnemyFirebreathingEffect(FirebreathingStrength.MAJOR, 'C'),
    },
  },
  enchantment: new EnchantmentFirebreathingEffect(),
}
