import { extendedColors, type ExtendedColor } from "@/types/Color";
import type { Game } from "@/types/Game";

export class OrbUtils {
  static BOARD_SIZE: number = 30;

  static countColor(game: Game, color: ExtendedColor): number {
    return game.orbs.filter(o => o.color === color).length;
  }

  static isDomainActive(game: Game): boolean {
    return !extendedColors
      .map(c => this.countColor(game, c))
      .find(c => c < 4);
  }

  static mostPrevalentColor(game: Game): ExtendedColor {
    return [...extendedColors]
      .sort(() => Math.random() - .5)
      .map(c => ({ c: c, count: this.countColor(game, c) }))
      .reduce((acc, c) => acc.count > c.count ? acc : c, { c: 'C', count: -1 }).c;
  }

  static leastPrevalentColor(game: Game): ExtendedColor {
    return [...extendedColors]
      .sort(() => Math.random() - .5)
      .map(c => ({ c: c, count: this.countColor(game, c) }))
      .reduce((acc, c) => acc.count < c.count ? acc : c, { c: 'C', count: 9999 }).c;
  }
}
