import type { MatchGroup } from '@/pages/BattleScreen.vue';
import type { BattleContext } from '@/types/BattleContext';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';

class MatchHealEffect extends Effect {
  id = 'team.match-heal';
  trigger = EffectTrigger.MATCH;
  matchEffect = async (context: BattleContext, match: MatchGroup) => {
    if (match.color === 'W') {
      await context.healTeam(match.size * 2);
    }
  };
}

export const matchHealEffect = new MatchHealEffect();
