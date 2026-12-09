import type { BattleContext } from '@/types/BattleContext';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';

class KillHealEffect extends Effect {
  trigger = EffectTrigger.KILL;
  id = 'team.kill-heal';
  effect = async (context: BattleContext) => {
    await context.healTeam(30);
  }
}

export const killHealEffect = new KillHealEffect();
