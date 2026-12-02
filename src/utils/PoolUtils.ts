import { Rarity } from '@/types/creatures/Creature';
import { shuffle } from './ArrayUtils';

export interface PoolableItem {
  name: string;
  pool: Record<string, Rarity | number>;
}

export class PoolUtils {
  static readonly ANY_POOL_CHANCE = 0.1;

  static getRandomItem<T extends PoolableItem>(
    items: ((new () => T) | T)[],
    plane: string,
    rarity?: Rarity | number,
    fallback: string = ''
  ): string {
    const instances: T[] = items.map(item =>
      typeof item === 'function' ? new (item as new () => T)() : item
    );

    const useAnyPool = Math.random() < PoolUtils.ANY_POOL_CHANCE;
    const primaryPool = useAnyPool ? 'any' : plane;
    const secondaryPool = useAnyPool ? plane : 'any';

    if (rarity !== undefined) {
      const targetRarity = Number(rarity);
      const match =
        PoolUtils.getItemByRarity(instances, primaryPool, targetRarity) ??
        PoolUtils.getItemByRarity(instances, secondaryPool, targetRarity);

      if (match !== undefined) {
        return match;
      }
    }

    return (
      PoolUtils.getWeightedRandomItem(instances, primaryPool) ??
      PoolUtils.getWeightedRandomItem(instances, secondaryPool) ??
      fallback
    );
  }

  private static getItemByRarity<T extends PoolableItem>(
    instances: T[],
    poolKey: string,
    targetRarity: number
  ): string | undefined {
    const matchingItems = instances.filter(item => {
      const itemRarity = item.pool[poolKey];
      return itemRarity !== undefined && Number(itemRarity) === targetRarity;
    });

    if (matchingItems.length > 0) {
      return shuffle(matchingItems)[0]?.name;
    }

    return undefined;
  }

  private static getWeightedRandomItem<T extends PoolableItem>(
    instances: T[],
    poolKey: string
  ): string | undefined {
    const rarityMap = new Map<number, T[]>();
    for (const item of instances) {
      const itemRarity = item.pool[poolKey];
      if (itemRarity !== undefined && Number(itemRarity) > 0) {
        const r = Number(itemRarity);
        if (!rarityMap.has(r)) {
          rarityMap.set(r, []);
        }
        rarityMap.get(r)!.push(item);
      }
    }

    if (rarityMap.size === 0) {
      return undefined;
    }

    const totalWeight = Array.from(rarityMap.keys()).reduce((sum, w) => sum + w, 0);
    let randomVal = Math.random() * totalWeight;
    let selectedRarity: number | undefined;

    for (const [r] of rarityMap.entries()) {
      if (randomVal < r) {
        selectedRarity = r;
        break;
      }
      randomVal -= r;
    }

    if (selectedRarity === undefined) {
      selectedRarity = Array.from(rarityMap.keys())[rarityMap.size - 1];
    }

    const itemsOfRarity = rarityMap.get(selectedRarity) ?? [];
    return shuffle(itemsOfRarity)[0]?.name;
  }
}
