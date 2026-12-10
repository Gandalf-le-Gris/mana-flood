import type { BattleContext } from '@/types/BattleContext';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';

class ArtifactDestructionEffect extends Effect {
  id = 'shared.artifact-destruction';
  trigger = EffectTrigger.ARTIFACT;
  effect = async (context: BattleContext) => {
    context.destroyOrbs(5, 'R');
  };
}

export const artifactDestructionEffect = new ArtifactDestructionEffect();
