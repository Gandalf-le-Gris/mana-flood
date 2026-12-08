import type { BattleContext } from '@/types/BattleContext';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';

class SpellDelayEffect extends Effect {
  trigger = EffectTrigger.SPELL;
  id = 'team.spell-delay'

  effect = async (context: BattleContext) => {
    await context.delayEnemy(1);
  }
}

class SpellDelayAllEffect extends Effect {
  trigger = EffectTrigger.SPELL;
  id = 'team.spell-delay-all'

  effect = async (context: BattleContext) => {
    await context.delayAllEnemies(1);
  }
}

export const spellDelayEffects = {
  enemy: new SpellDelayEffect(),
  all: new SpellDelayAllEffect(),
};
