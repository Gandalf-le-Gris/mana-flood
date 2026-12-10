import type { BattleContext } from '@/types/BattleContext';
import type { EventParams } from '@/utils/GameUtils';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';

class MatchHealEffect extends Effect {
  id = 'team.match-heal';
  trigger = EffectTrigger.MATCH;
  effect = async (context: BattleContext, { match }: EventParams) => {
    if (match?.color === 'W') {
      await context.healTeam(match.size * 2);
    }
  };
}

export const matchHealEffect = new MatchHealEffect();
