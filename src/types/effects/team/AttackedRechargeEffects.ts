import type { BattleContext } from '@/types/BattleContext';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';
import { choiceWithPredicate } from '@/utils/ArrayUtils';
import type { EventParams } from '@/utils/GameUtils';

class AttackedRandomCreatureRechargeEffect extends Effect {
  trigger = EffectTrigger.ATTACKED;

  id = 'team.attacked-random-creature-recharge';

  effect = async (context: BattleContext) => {
    const [_, index] = choiceWithPredicate(context.game.cooldowns, c => !!c);
    if (index >= 0) {
      await context.rechargeCreature(index, 1);
    }
  }
}

class AttackedRandomArtifactRechargeEffect extends Effect {
  trigger = EffectTrigger.ATTACKED;

  id = 'team.attacked-random-artifact-recharge';

  effect = async (context: BattleContext) => {
    const [_, index] = choiceWithPredicate(context.game.artifactCooldowns, c => !!c);
    if (index >= 0) {
      await context.rechargeArtifact(index, 1);
    }
  }
}

class AttackedCreatureRechargeEffect extends Effect {
  trigger = EffectTrigger.ATTACKED;

  id = 'team.attacked-creature-recharge';

  effect = async (context: BattleContext, params: EventParams) => {
    if (params.sourceIndex != undefined && params.sourceIndex >= 0)
    await context.rechargeCreature(params.sourceIndex, 1);
  }
}

class AttackedArtifactRechargeEffect extends Effect {
  trigger = EffectTrigger.ATTACKED;

  id = 'team.attacked-artifact-recharge';

  effect = async (context: BattleContext, params: EventParams) => {
    if (params.sourceIndex != undefined && params.sourceIndex >= 0)
    await context.rechargeArtifact(params.sourceIndex, 1);
  }
}

export const attackedRechargeEffects = {
  randomCreatureRecharge: new AttackedRandomCreatureRechargeEffect(),
  randomArtifactRecharge: new AttackedRandomArtifactRechargeEffect(),
  creatureRecharge: new AttackedCreatureRechargeEffect(),
  artifactRecharge: new AttackedArtifactRechargeEffect(),
}
