import { Effect } from "../Effect";

export const damageShieldEffects = {
  minor: new Effect().withId('enemy.minor-damage-shield'),
  normal: new Effect().withId('enemy.damage-shield'),
  major: new Effect().withId('enemy.major-damage-shield'),
}
