import type { BattleContext } from '@/types/BattleContext';
import type { EventParams } from '@/utils/GameUtils';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';

class ArtifactHealingEffect extends Effect {
  id = 'team.artifact-healing';
  trigger = EffectTrigger.ARTIFACT;
  effect = async (context: BattleContext) => {
    context.healTeam(20);
  };
}

class EnemyArtifactHealingEffect extends Effect {
  id = 'enemy.artifact-healing';
  trigger = EffectTrigger.ARTIFACT;
  effect = async (context: BattleContext, { sourceIndex }: EventParams) => {
    context.healEnemy('20%', sourceIndex);
  };
}

class ArtifactPunishEffect extends Effect {
  id = 'enemy.artifact-punish';
  trigger = EffectTrigger.ARTIFACT;
  effect = async (context: BattleContext) => {
    context.damageTeam(75);
  };
}

export const artifactHealingEffects = {
  team: new ArtifactHealingEffect(),
  enemy: new EnemyArtifactHealingEffect(),
  punish: new ArtifactPunishEffect(),
}
