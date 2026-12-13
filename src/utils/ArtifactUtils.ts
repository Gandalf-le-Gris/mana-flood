import { artifacts } from "@/types/artifacts/artifacts";
import { Rarity } from "@/types/creatures/Creature";
import { PoolUtils } from "./PoolUtils";
import type { Artifact } from '@/types/artifacts/Artifact';
import type { Game } from "@/types/Game";

export class ArtifactUtils {
  static getRandomArtifact(plane: string, rarity?: Rarity | number, game?: Game): string {
    return PoolUtils.getRandomItem(artifacts, plane, rarity, game, 'spellbook');
  }

  static getRarity(artifact: Artifact): Rarity {
    if (artifact.token)
      return Rarity.COMMON;
    return Object.values(artifact.pool).reduce((acc, x) => x > acc ? x : acc, Rarity.BOSS);
  }
}
