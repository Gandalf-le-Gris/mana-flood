import type { BattleContext } from '@/types/BattleContext';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';


class BattleStartShuffleEffect extends Effect {
  trigger = EffectTrigger.BATTLE_START;
  id = 'shared.battle-start-shuffle';

  effect = async (context: BattleContext) => {
    await context.shuffleBoard();
  }
}

export const battleStartShuffleEffect = new BattleStartShuffleEffect();
