import type { BattleContext } from '@/types/BattleContext';
import { buildCreature } from '@/types/creatures/creatures';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';

class BattleStartCreatureDelayEffect extends Effect {
  trigger = EffectTrigger.BATTLE_START;
  id = 'enemy.battle-start-creature-delay';
  effect = async (context: BattleContext) => {
    for (let i = 0; i < context.game.team.length; i++) {
      if (context.game.team[i] && buildCreature(context.game.team[i]!).activatedAbility) {
        context.rechargeCreature(i, -2);
      }
    }
  }
}

export const battleStartCreatureDelayEffect = new BattleStartCreatureDelayEffect();
