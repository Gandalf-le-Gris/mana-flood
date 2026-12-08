import { Effect } from "../Effect";

export const delayImmunityEffects = {
  team: new Effect().withId('team.delay-immunity'),
  enemy: new Effect().withId('enemy.delay-immunity'),
};
