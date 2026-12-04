import type { BattleContext } from '@/types/BattleContext';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';
import { GameUtils, type EventParams } from '@/utils/GameUtils';

class RegenerateSelfEffect extends Effect {
  trigger = EffectTrigger.TURN_END;
  id = 'enemy.turn-end-regenerate-self';
  effect = async (context: BattleContext, { sourceIndex }: EventParams) => {
    await context.healEnemy('10%', sourceIndex);
  }
}

class RegenerateEnemiesEffect extends Effect {
  trigger = EffectTrigger.TURN_END;
  id = 'enemy.turn-end-regenerate-enemies';
  effect = async (context: BattleContext) => {
    await context.healAllEnemies('10%');
  }
}

class RegenerateTeamEffect extends Effect {
  trigger = EffectTrigger.TURN_END;
  id = 'team.turn-end-regenerate-team';
  effect = async (context: BattleContext) => {
    await context.healTeam(Math.round(GameUtils.getTotalHp(context.game) * .03));
  }
}

export const regenerateEffects = {
  regenerateSelf: new RegenerateSelfEffect(),
  regenerateEnemies: new RegenerateEnemiesEffect(),
  regenerateTeam: new RegenerateTeamEffect(),
}
