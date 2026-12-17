import type { BattleContext } from "@/types/BattleContext";
import { Rarity } from '@/types/creatures/Creature';
import { CreatureUtils } from '@/utils/CreatureUtils';
import { OrbUtils } from "@/utils/OrbUtils";
import { ActivatedEffect } from "./ActivatedEffect";
import type { Game } from '@/types/Game';

class ExecuteStrength {
  readonly value: Rarity = Rarity.COMMON;
  readonly name: string = "";
  readonly cooldown: number = 1;

  static MINOR: ExecuteStrength = { value: Rarity.COMMON, name: 'murder', cooldown: 12 };
  static NORMAL: ExecuteStrength = { value: Rarity.RARE, name: 'assassination', cooldown: 20 };
  static MAJOR: ExecuteStrength = { value: Rarity.BOSS, name: 'execution', cooldown: 30 };
}

class ExecutionEffect extends ActivatedEffect {
  readonly strength: ExecuteStrength;

  constructor(strength: ExecuteStrength) {
    super();
    this.id = strength.name;
    this.cooldown = strength.cooldown;
    this.strength = strength;
  }

  async execute(context: BattleContext): Promise<boolean> {
    await context.executeEnemy(this.strength.value);
    return true;
  }
}

class PrismaticEndingEffect extends ActivatedEffect {
  id = 'prismatic-ending';
  cooldown = 15;
  async execute(context: BattleContext): Promise<boolean> {
    await context.executeEnemy(OrbUtils.isDomainActive(context.game) ? Rarity.RARE : Rarity.COMMON);
    return true;
  }
}

class TributeToUrborgEffect extends ActivatedEffect {
  id = 'tribute-to-urborg';
  cooldown = 15;
  async execute(context: BattleContext): Promise<boolean> {
    await context.executeEnemy(OrbUtils.countColor(context.game, 'B') >= 15 ? Rarity.RARE : Rarity.COMMON);
    return true;
  }
}

class ElvishFuryEffect extends ActivatedEffect {
  id = 'elvish-fury';
  cooldown = 15;
  async execute(context: BattleContext): Promise<boolean> {
    await context.executeEnemy(CreatureUtils.getEffectiveTeamAffinity(context.game).G >= 50 ? Rarity.RARE : Rarity.COMMON);
    return true;
  }
}

class AllIsDustEffect extends ActivatedEffect {
  id = 'all-is-dust';
  cooldown = 15;
  async execute(context: BattleContext): Promise<boolean> {
    await context.executeEnemy(Rarity.RARE);
    if (OrbUtils.countColor(context.game, 'C') < 10) {
      await context.damageTeam(100);
    }
    return true;
  }
  condition = (game: Game) => {
    return game.hp > 100 || OrbUtils.countColor(game, 'C') >= 10;
  }
}

export const executionEffects = {
  murder: new ExecutionEffect(ExecuteStrength.MINOR),
  assassination: new ExecutionEffect(ExecuteStrength.NORMAL),
  execution: new ExecutionEffect(ExecuteStrength.MAJOR),
  prismaticEnding: new PrismaticEndingEffect(),
  tributeToUrborg: new TributeToUrborgEffect(),
  elvishFury: new ElvishFuryEffect(),
  allIsDust: new AllIsDustEffect(),
}
