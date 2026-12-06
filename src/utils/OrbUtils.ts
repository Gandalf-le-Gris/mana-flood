import { extendedColors, type ExtendedColor } from "@/types/Color";
import type { Game } from "@/types/Game";

export class OrbUtils {
  static countColor(game: Game, color: ExtendedColor): number {
    return game.orbs.filter(o => o.color === color).length;
  }

  static isDomainActive(game: Game): boolean {
    return !extendedColors
      .map(c => this.countColor(game, c))
      .find(c => c < 4);
  }
}
