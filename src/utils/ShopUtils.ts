import type { Game, ShopContent } from "@/types/Game";
import { choice, shuffle } from "./ArrayUtils";
import { ArtifactUtils } from "./ArtifactUtils";
import { EnchantmentUtils } from "./EnchantmentsUtils";
import { buildCreature } from '@/types/creatures/creatures';
import { SpellUtils } from './SpellUtils';
import { GameUtils } from './GameUtils';
import { CreatureUtils } from './CreatureUtils';
import { Rarity } from '@/types/creatures/Creature';
import { buildArtifact } from '@/types/artifacts/artifacts';
import { buildEnchantment } from '@/types/enchantments/enchantments';

export class ShopUtils {
  static getShop(game: Game): ShopContent {
    const shopContent: ShopContent = {};
    const options = shuffle(['creature', 'artifact', 'enchantment', 'spell'])
      .slice(0, 1 + Number(Math.random() < .75) + Number(Math.random() < .25));
    if (options.includes('creature') || options.length < 2) {
      if (game.currentEnemies.length) {
        shopContent.creature = choice(game.currentEnemies.filter(e => !buildCreature(e).token));
      } else {
        shopContent.creature = CreatureUtils.getRandomCreature(game.plane, undefined, game);
      }
    }
    if (options.includes('artifact'))
      shopContent.artifact = ArtifactUtils.getRandomArtifact(game.plane, undefined, game);
    if (options.includes('enchantment'))
      shopContent.enchantment = EnchantmentUtils.getRandomEnchantment(game.plane, undefined, game);
    if (options.includes('spell'))
      shopContent.spell = SpellUtils.getRandomSpell(game.plane, undefined, game);

    if (GameUtils.countEffectActive(game, 'team.better-creature-rewards')) {
      let targetRarity;
      if (shopContent.creature) {
        targetRarity = CreatureUtils.getRarity(buildCreature(shopContent.creature));
        if (Math.random() < .3) {
          targetRarity = Rarity.getHigerRarity(targetRarity);
        }
      }
      shopContent.creature = CreatureUtils.getRandomCreature(game.plane, targetRarity, game);
    }

    if (GameUtils.countEffectActive(game, 'team.better-artifact-rewards')) {
      let targetRarity;
      if (shopContent.artifact) {
        targetRarity = ArtifactUtils.getRarity(buildArtifact(shopContent.artifact));
        if (Math.random() < .3) {
          targetRarity = Rarity.getHigerRarity(targetRarity);
        }
      }
      shopContent.artifact = ArtifactUtils.getRandomArtifact(game.plane, targetRarity, game);
    }

    if (GameUtils.countEffectActive(game, 'team.better-enchantment-rewards')) {
      let targetRarity;
      if (shopContent.enchantment) {
        targetRarity = EnchantmentUtils.getRarity(buildEnchantment(shopContent.enchantment));
        if (Math.random() < .3) {
          targetRarity = Rarity.getHigerRarity(targetRarity);
        }
      }
      shopContent.enchantment = EnchantmentUtils.getRandomEnchantment(game.plane, targetRarity, game);
    }

    if (Object.values(shopContent).filter(v => v).length < 2)
      shopContent.rerolls = true;

    return shopContent;
  }
}
