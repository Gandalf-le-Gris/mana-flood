import type { BattleContext } from '@/types/BattleContext';
import { GameUtils, type EventParams } from '@/utils/GameUtils';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';

class EldraziEmergenceEffect extends Effect {
  id = 'team.eldrazi-emergence';
  trigger = EffectTrigger.MATCH;
  effect = async (context: BattleContext, { match, sourceIndex }: EventParams) => {
    if (sourceIndex != undefined && match?.color === 'C' && match.size >= 15) {
      context.game.artifacts[sourceIndex] = null;
      context.game.artifactCooldowns[sourceIndex] = 0;
      context.game.team[sourceIndex] = 'desolation-twin';
      context.game.cooldowns[sourceIndex] = 0;
      context.game.hp = Math.min(GameUtils.getTotalHp(context.game), context.game.hp);
    }
  };
}

export const eldraziEmergenceEffect = new EldraziEmergenceEffect();
