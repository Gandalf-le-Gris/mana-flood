import { Effect } from '../Effect';

export const damageAmplificationEffects = {
  white: new Effect().withId('team.damage-amplification-white'),
  blue: new Effect().withId('team.damage-amplification-blue'),
  black: new Effect().withId('team.damage-amplification-black'),
  red: new Effect().withId('team.damage-amplification-red'),
  green: new Effect().withId('team.damage-amplification-green'),
  colorless: new Effect().withId('team.damage-amplification-colorless'),
};
