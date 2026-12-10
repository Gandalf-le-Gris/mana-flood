import type { BattleContext } from '@/types/BattleContext';
import type { EventParams } from '@/utils/GameUtils';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';

class ArtifactRechargeEffect extends Effect {
  id = 'team.artifact-recharge';
  trigger = EffectTrigger.MATCH;
  effect = async (context: BattleContext, { match }: EventParams) => {
    if (match?.color === 'C' && match.size >= 5) {
      const i = context.game.artifactCooldowns.findIndex(c => c > 0);
      if (i >= 0) {
        await context.rechargeArtifact(i, 1);
      }
    }
  };
}

export const artifactRechargeEffect = new ArtifactRechargeEffect();
