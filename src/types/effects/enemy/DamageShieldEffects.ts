import { Effect } from "../Effect";

export const damageShieldEffects = {
  minor: new Effect().withId('enemy.minor-damage-shield'),
  normal: new Effect().withId('enemy.damage-shield'),
  major: new Effect().withId('enemy.major-damage-shield'),
  white: new Effect().withId('enemy.white-damage-shield'),
  blue: new Effect().withId('enemy.blue-damage-shield'),
  black: new Effect().withId('enemy.black-damage-shield'),
  red: new Effect().withId('enemy.red-damage-shield'),
  green: new Effect().withId('enemy.green-damage-shield'),
  colorless: new Effect().withId('enemy.colorless-damage-shield'),
}
