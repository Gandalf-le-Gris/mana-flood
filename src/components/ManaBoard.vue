<template>
  <div>
    <div class="board-container">
      <div class="board" :style="boardStyle">
        <transition-group name="orb-fade">
          <mana-orb
            v-for="orb in game.orbs"
            :key="orb.uuid"
            :color="orb.color"
            :size="orbSize"
            :active="activeOrb?.uuid === orb.uuid"
            :converting="orb.converting"
            :destroying="orb.destroying"
            :style="{
              '--x': `${orb.c * orbSize}px`,
              '--y': `${orb.r * orbSize}px`,
              ...getOrbStyle(orb)
            }"
            class="orb-element"
            :class="{ isDragging }"
            @mousedown="onMouseDown($event, orb)"
          />
        </transition-group>
      </div>
      <div
        v-if="timer"
        class="timer"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useGameStore } from '@/stores/gameStore';
import { extendedColors, type ExtendedColor } from '@/types/Color';
import { Orb } from '@/types/Orb';
import type { Effect } from '@/types/effects/Effect.ts';
import { choice } from '@/utils/ArrayUtils';
import { GameUtils } from '@/utils/GameUtils';
import { computed, onMounted, ref } from 'vue';
import ManaOrb from './ManaOrb.vue';

const emit = defineEmits(['match', 'turn-end']);

const props = withDefaults(defineProps<{
  disabled?: boolean;
}>(), {
  disabled: false,
});

const rows = ref(5);
const cols = ref(6);
const orbSize = ref(150);
const pendingOpsCount = ref(0);
const isProcessing = computed(() => pendingOpsCount.value > 0);
const isDragging = ref(false);
const activeOrb = ref<Orb | null>(null);
const boardRect = ref<DOMRect | null>(null);
const grabOffset = { x: 0, y: 0 };
const mousePos = ref({ x: 0, y: 0 });
const boardScale = ref({ x: 1, y: 1 });
const timer = ref(0);

let boardQueue: Promise<unknown> = Promise.resolve();

function enqueueBoardOp<T>(op: () => Promise<T>): Promise<T> {
  pendingOpsCount.value++;
  const run = boardQueue.then(op, op);
  boardQueue = run.then(() => undefined, () => undefined);
  return run.finally(() => {
    pendingOpsCount.value = Math.max(0, pendingOpsCount.value - 1);
  });
}


const game = useGameStore().current!;

const boardStyle = computed(() => ({
  width: `${cols.value * orbSize.value}px`,
  height: `${rows.value * orbSize.value}px`
}));

const getOrbStyle = (orb: Orb) => {
  const isHeld = activeOrb.value?.uuid === orb.uuid;
  return {
    zIndex: isHeld ? 1000 : (orb.converting || orb.destroying ? 500 : orb.r + 10),
    pointerEvents: isHeld ? 'none' : 'auto',
    cursor: isProcessing.value || props.disabled ? 'not-allowed' : 'grab'
  };
};

const getOrbAt = (r: number, c: number) => game.orbs.find(o => o.r === r && o.c === c);

async function initOrbs() {
  const newOrbs: Orb[] = [];
  for (let r = 0; r < rows.value; r++) {
    for (let c = 0; c < cols.value; c++) {
      newOrbs.push(new Orb(choice(extendedColors), r, c));
    }
  }
  game.orbs = newOrbs;
  if (findMatches().length) {
    await initOrbs();
  }
}

async function processMatches() {
  const matches = findMatches();
  if (!matches.length) {
    return;
  }

  const coordsToRemove = new Set(
    matches.flatMap(g => g.coords.map(c => `${c.r},${c.c}`))
  );
  game.orbs = game.orbs.filter(o => !coordsToRemove.has(`${o.r},${o.c}`));

  await delay(400);

  emit('match', matches);
  await collapseColumns();
  await refillBoard();
  await delay(500);

  await processMatches();
}

async function collapseColumns() {
  for (let c = 0; c < cols.value; c++) {
    let emptyRow = rows.value - 1;
    for (let r = rows.value - 1; r >= 0; r--) {
      const orb = getOrbAt(r, c);
      if (orb) {
        if (r !== emptyRow) {
          orb.r = emptyRow;
        }
        emptyRow--;
      }
    }
  }
}

async function refillBoard() {
  const activeEffects: Effect[] = GameUtils.getActiveEffects(game);
  const weights: Record<ExtendedColor, number> = {
    W: 1,
    U: 1,
    B: 1,
    R: 1,
    G: 1,
    C: 1,
  };
  for (const effect of activeEffects) {
    if (effect.orbRateModifier) {
      Object.entries(effect.orbRateModifier).forEach(([c, v]) => {
        const color = c as ExtendedColor;
        if (weights[color] !== undefined) {
          weights[color] = Math.max(0, weights[color] + v);
        }
      });
    }
  }
  const weightedArray: [ExtendedColor, number][] = Object.entries(weights) as [ExtendedColor, number][];
  const totalWeight: number = weightedArray.reduce((acc, [_, x]) => acc + x, 0);

  const newOrbs = [...game.orbs];
  for (let c = 0; c < cols.value; c++) {
    for (let r = 0; r < rows.value; r++) {
      const idx = r * cols.value + c;
      if (!newOrbs.find(o => o.c === c && o.r === r)) {
        const orb = new Orb(getNextColor(weightedArray, totalWeight), r, c);
        newOrbs.splice(idx, 0, orb);
      }
    }
  }
  game.orbs = newOrbs;
}

function getNextColor(weightedArray: [ExtendedColor, number][], totalWeight: number): ExtendedColor {
  if (totalWeight <= 0) {
    return choice(extendedColors);
  }
  let target = Math.random() * totalWeight;
  for (const [color, weight] of weightedArray) {
    if (weight <= 0) continue;
    if (target < weight) {
      return color;
    }
    target -= weight;
  }
  return weightedArray[weightedArray.length - 1]?.[0] ?? 'C';
}

interface Coord { r: number; c: number }
interface MatchGroup {
  coords: Coord[];
  color: ExtendedColor;
  size: number;
}

function findMatches(): MatchGroup[] {
  const matchedCoords = new Set<string>();

  for (let r = 0; r < rows.value; r++) {
    for (let c = 0; c < cols.value; c++) {
      const currentOrb = getOrbAt(r, c);
      if (!currentOrb) continue;

      const color = currentOrb.color;

      if (c <= cols.value - 3) {
        const o2 = getOrbAt(r, c + 1);
        const o3 = getOrbAt(r, c + 2);
        if (o2?.color === color && o3?.color === color) {
          matchedCoords.add(`${r},${c}`);
          matchedCoords.add(`${r},${c + 1}`);
          matchedCoords.add(`${r},${c + 2}`);
        }
      }

      if (r <= rows.value - 3) {
        const o2 = getOrbAt(r + 1, c);
        const o3 = getOrbAt(r + 2, c);
        if (o2?.color === color && o3?.color === color) {
          matchedCoords.add(`${r},${c}`);
          matchedCoords.add(`${r + 1},${c}`);
          matchedCoords.add(`${r + 2},${c}`);
        }
      }
    }
  }

  const finalGroups: MatchGroup[] = [];
  const visited = new Set<string>();

  for (const coordStr of matchedCoords) {
    if (visited.has(coordStr)) continue;

    const [startR, startC] = coordStr.split(',').map(Number);
    const groupColor = getOrbAt(startR, startC)?.color;
    if (!groupColor) continue;

    const currentGroupCoords: Coord[] = [];
    const queue: string[] = [coordStr];
    visited.add(coordStr);

    while (queue.length > 0) {
      const curr = queue.shift()!;
      const [r, c] = curr.split(',').map(Number);
      currentGroupCoords.push({ r, c });

      const neighbors = [
        { r: r + 1, c },
        { r: r - 1, c },
        { r, c: c + 1 },
        { r, c: c - 1 }
      ];

      for (const nb of neighbors) {
        const nbKey = `${nb.r},${nb.c}`;
        if (matchedCoords.has(nbKey) && !visited.has(nbKey)) {
          const nbOrb = getOrbAt(nb.r, nb.c);
          if (nbOrb?.color === groupColor) {
            visited.add(nbKey);
            queue.push(nbKey);
          }
        }
      }
    }

    finalGroups.push({
      coords: currentGroupCoords,
      color: groupColor,
      size: currentGroupCoords.length
    });
  }

  return finalGroups;
}

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

function onMouseDown(e: MouseEvent, orb: Orb) {
  if (isProcessing.value || props.disabled) return;

  const boardElement = (e.currentTarget as HTMLElement).closest('.board') as HTMLElement;
  if (!boardElement) return;

  const rect = boardElement.getBoundingClientRect();
  boardRect.value = rect;

  boardScale.value = {
    x: rect.width / (cols.value * orbSize.value),
    y: rect.height / (rows.value * orbSize.value)
  };

  isDragging.value = true;
  activeOrb.value = orb;

  const localX = (e.clientX - rect.left) / boardScale.value.x;
  const localY = (e.clientY - rect.top) / boardScale.value.y;

  grabOffset.x = localX - (orb.c * orbSize.value);
  grabOffset.y = localY - (orb.r * orbSize.value);

  mousePos.value = { x: localX, y: localY };

  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('mouseup', onMouseUp);
}

function onMouseMove(e: MouseEvent) {
  if (!activeOrb.value || !boardRect.value) {
    return;
  }

  const localX = (e.clientX - boardRect.value.left) / boardScale.value.x;
  const localY = (e.clientY - boardRect.value.top) / boardScale.value.y;
  
  mousePos.value = { x: localX, y: localY };

  const visualX = localX - grabOffset.x;
  const visualY = localY - grabOffset.y;

  const targetC = Math.floor((visualX + orbSize.value / 2) / orbSize.value);
  const targetR = Math.floor((visualY + orbSize.value / 2) / orbSize.value);

  if (targetR >= 0 && targetR < rows.value && targetC >= 0 && targetC < cols.value) {
    if (targetR !== activeOrb.value.r || targetC !== activeOrb.value.c) {
      if (timer.value <= 0) {
        startTimer();
      }

      const orbAtTarget = getOrbAt(targetR, targetC);
      if (orbAtTarget) {
        const oldR = activeOrb.value.r;
        const oldC = activeOrb.value.c;
        orbAtTarget.r = oldR;
        orbAtTarget.c = oldC;
        activeOrb.value.r = targetR;
        activeOrb.value.c = targetC;
      }
    }
  }
}

async function onMouseUp() {
  stopTimer();

  isDragging.value = false;
  activeOrb.value = null;
  grabOffset.x = 0;
  grabOffset.y = 0;

  window.removeEventListener('mousemove', onMouseMove);
  window.removeEventListener('mouseup', onMouseUp);

  await enqueueBoardOp(async () => {
    await processMatches();
  });
  emit('turn-end');
}

const totalTimer = computed<number>(() => GameUtils.getTotalTimer(game));
const timerWidth = computed<string>(() => `calc(${timer.value / totalTimer.value * 100}% - 200px)`);
const timerTimeout = ref<number>(-1);

function startTimer() {
  timer.value = totalTimer.value;
  timerTimeout.value = setInterval(decreaseTimer, 100);
}

async function decreaseTimer() {
  timer.value -= .1;
  if (timer.value <= 0) {
    stopTimer();
    await onMouseUp();
  }
}

function stopTimer() {
  timer.value = 0;
  clearInterval(timerTimeout.value);
}

async function convertOrbs(count: number, toColor: ExtendedColor, fromColor?: ExtendedColor): Promise<boolean> {
  if (isDragging.value) return false;
  return enqueueBoardOp(async () => {
    const eligibleOrbs = game.orbs.filter(o => {
      if (fromColor) {
        return o.color === fromColor && o.color !== toColor;
      }
      return o.color !== toColor;
    });

    if (eligibleOrbs.length === 0) return false;

    const shuffled = [...eligibleOrbs].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, count);

    for (const orb of selected) {
      orb.converting = true;
    }

    await delay(250);

    for (const orb of selected) {
      orb.color = toColor;
    }

    await delay(250);

    for (const orb of selected) {
      orb.converting = false;
    }

    return true;
  });
}

async function destroyOrbs(count: number, avoidColor?: ExtendedColor, targetColor?: ExtendedColor): Promise<boolean> {
  if (isDragging.value) return false;
  return enqueueBoardOp(async () => {
    const eligibleOrbs = game.orbs.filter(o => {
      if (targetColor) {
        return o.color === targetColor && o.color !== avoidColor;
      }
      return o.color !== avoidColor;
    });

    if (eligibleOrbs.length === 0) return false;

    const shuffled = [...eligibleOrbs].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, count);

    for (const orb of selected) {
      orb.destroying = true;
    }

    await delay(500);

    const coordsToRemove = new Set(
      selected.map(c => `${c.r},${c.c}`)
    );
    game.orbs = game.orbs.filter(o => !coordsToRemove.has(`${o.r},${o.c}`));
    await delay(200);
    await collapseColumns();
    await refillBoard();
    await delay(200);

    return true;
  });
}

async function shuffleBoard(): Promise<boolean> {
  if (isDragging.value) return false;
  return enqueueBoardOp(async () => {
    const colors = game.orbs.map(o => o.color).sort(() => Math.random() - 0.5);
    game.orbs.forEach((orb, i) => {
      orb.color = colors[i];
    });
    await delay(500);
    return true;
  });
}

function isBusy(): boolean {
  return isProcessing.value || isDragging.value;
}

defineExpose({
  convertOrbs,
  destroyOrbs,
  shuffleBoard,
  isBusy,
});

onMounted(() => {
  if (game.orbs.length < cols.value * rows.value) {
    initOrbs();
  }
});
</script>

<style lang="scss" scoped>
.board-container {
  user-select: none;
  touch-action: none;
  position: relative;
  padding: 20px;

  &::before {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    content: '';
    background: #000a;
    border-radius: 40px;
  }

  &:after {
    position: absolute;
    top: -20px;
    left: -20px;
    right: -20px;
    bottom: -20px;
    content: '';
    border-image: url(/ui/metal-frame.png) 100 / 80px round;
  }
}

.board {
  position: relative;
}

.orb-element {
  position: absolute;
  top: 0;
  left: 0;
  transform: translate(var(--x), var(--y));
  transition: transform 0.15s cubic-bezier(0.34, 1.36, 0.64, 1);
  will-change: transform;

  &:not(.isDragging) {
    transition: all 0.5s cubic-bezier(0.34, 1.36, 0.64, 1), z-index 0s;
  }
}

.orb-fade-enter-from {
  opacity: 0;
  margin-top: -500px;
}

.orb-fade-enter-active {
  transition: all 0.5s cubic-bezier(0.34, 1.36, 0.64, 1);
}

.orb-fade-leave-to {
  opacity: 0;
}

.orb-fade-leave-active {
  transition: opacity 0.3s ease, scale 0.3s ease;
  position: absolute !important;
  z-index: 0 !important;
}

.timer {
  position: absolute;
  top: -60px;
  left: 50%;
  transform: translateX(-50%);
  width: v-bind('timerWidth');
  transition: width .1s linear;
  height: 20px;
  background-color: red;
}
</style>
