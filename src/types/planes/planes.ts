import { BlindEternities } from './BlindEternities';
import { Dominaria } from "./Dominaria";
import { Llanowar } from './Llanowar';
import { MeditationRealm } from './MeditationRealm';
import { NewBenalia } from './NewBenalia';
import type { Plane } from "./Plane";
import { Ravnica } from './Ravnica';
import { Shiv } from './Shiv';
import { Tolaria } from './Tolaria';
import { Urborg } from './Urborg';
import { Zendikar } from './Zendikar';

export const planes: typeof Plane[] = [
  MeditationRealm,

  Dominaria,
  NewBenalia,
  Tolaria,
  Urborg,
  Shiv,
  Llanowar,

  Ravnica,

  // Zendikar,

  BlindEternities,
];

export function buildPlane(plane: string | Plane): Plane {
  if (typeof plane !== 'string') {
    plane = plane.name;
  }
  for (const builder of planes) {
    const p: Plane = new builder();
    if (p.name === plane) {
      return p;
    }
  }
  throw `Plane not found: ${plane}`
}
