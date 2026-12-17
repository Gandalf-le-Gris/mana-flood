import type { BattleContext } from '@/types/BattleContext';
import { Effect } from '../Effect';
import { EffectTrigger } from '../EffectTrigger';
import { choiceWithPredicate } from '@/utils/ArrayUtils';
import type { EventParams } from '@/utils/GameUtils';
import { getColorName, type ExtendedColor } from '@/types/Color';
import { buildCreature } from '@/types/creatures/creatures';

class BattleEndRandomCreatureRechargeEffect extends Effect {
  trigger = EffectTrigger.BATTLE_END;

  id = 'team.battle-end-random-creature-recharge';

  effect = async (context: BattleContext) => {
    const [_, index] = choiceWithPredicate(context.game.cooldowns, c => !!c);
    if (index >= 0) {
      await context.rechargeCreature(index, 1);
    }
  }
}

class BattleEndRandomArtifactRechargeEffect extends Effect {
  trigger = EffectTrigger.BATTLE_END;

  id = 'team.battle-end-random-artifact-recharge';

  effect = async (context: BattleContext) => {
    const [_, index] = choiceWithPredicate(context.game.artifactCooldowns, c => !!c);
    if (index >= 0) {
      await context.rechargeArtifact(index, 1);
    }
  }
}

class BattleEndCreatureRechargeEffect extends Effect {
  trigger = EffectTrigger.BATTLE_END;

  id = 'team.battle-end-creature-recharge';

  effect = async (context: BattleContext, params: EventParams) => {
    if (params.sourceIndex != undefined && params.sourceIndex >= 0)
    await context.rechargeCreature(params.sourceIndex, 1);
  }
}

class BattleEndArtifactRechargeEffect extends Effect {
  trigger = EffectTrigger.BATTLE_END;

  id = 'team.battle-end-artifact-recharge';

  effect = async (context: BattleContext, params: EventParams) => {
    if (params.sourceIndex != undefined && params.sourceIndex >= 0)
    await context.rechargeArtifact(params.sourceIndex, 1);
  }
}

class BattleEndColoredCreatureRechargeEffect extends Effect {
  trigger = EffectTrigger.BATTLE_END;

  readonly color: ExtendedColor;

  constructor(color: ExtendedColor) {
    super();
    this.id = `team.battle-end-${getColorName(color)}-creature-recharge`;
    this.color = color;
  }

  effect = async (context: BattleContext) => {
    for (let i = 0; i < context.game.team.length; i++) {
      const creature = context.game.team[i] ? buildCreature(context.game.team[i]!) : null;
      if (
        (this.color === 'C' && !creature?.colors.length || creature?.colors.includes(this.color as 'W'))
        && context.game.cooldowns[i]
      ) {
        await context.rechargeCreature(i, 1);
      }
    }
  }
}

export const battleEndRechargeEffects = {
  randomCreatureRecharge: new BattleEndRandomCreatureRechargeEffect(),
  randomArtifactRecharge: new BattleEndRandomArtifactRechargeEffect(),
  creatureRecharge: new BattleEndCreatureRechargeEffect(),
  artifactRecharge: new BattleEndArtifactRechargeEffect(),
  whiteCreatureRecharge: new BattleEndColoredCreatureRechargeEffect('W'),
  blueCreatureRecharge: new BattleEndColoredCreatureRechargeEffect('U'),
  blackCreatureRecharge: new BattleEndColoredCreatureRechargeEffect('B'),
  redCreatureRecharge: new BattleEndColoredCreatureRechargeEffect('R'),
  greenCreatureRecharge: new BattleEndColoredCreatureRechargeEffect('G'),
  colorlessCreatureRecharge: new BattleEndColoredCreatureRechargeEffect('C'),
}
