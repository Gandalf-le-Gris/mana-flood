import type { BattleContext } from '@/types/BattleContext';
import type { EventParams } from '@/utils/GameUtils';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';
import { buildCreature } from '@/types/creatures/creatures';
import { CreatureUtils } from '@/utils/CreatureUtils';

class MatchDamageEffect extends Effect {
  id = 'team.match-damage';
  trigger = EffectTrigger.MATCH;
  effect = async (context: BattleContext, { sourceIndex }: EventParams) => {
    if (sourceIndex != undefined && context.game.team[sourceIndex]) {
      const creature = buildCreature(context.game.team[sourceIndex]);
      const damages = {
        R: CreatureUtils.getDamage(creature, 'R', 1, sourceIndex, context.game),
        C: CreatureUtils.getDamage(creature, 'C', 1, sourceIndex, context.game),
      };
      if (damages.R > damages.C) {
        await context.damageEnemy(damages.R, 'R');
      } else {
        await context.damageEnemy(damages.C, 'C');
      }
    }
  }
}

export const matchDamageEffect = new MatchDamageEffect();
