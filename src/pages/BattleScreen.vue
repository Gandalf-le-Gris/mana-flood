<template>
  <div class="background">
    <transition name="bg-fade">
      <div
        :key="game.plane"
        class="bg-layer"
        :style="{ backgroundImage }"
      />
    </transition>
    <div class="general-info beleren-small-caps d-flex">
      {{ $t(`planes.name.${buildPlane(game.plane).name}`) }}<template v-if=game.floor> - {{ game.floor }}</template>
      <v-divider
        vertical
        thickness="2"
        opacity="1"
        class="mx-8"
      />
      {{ game.rerolls }}
      <v-icon
        icon="mtg:reroll"
        size="xs"
        class="ml-1 icon-shadow"
        style="margin-top: -2px"
      />
    </div>
    <battle-info
      ref="battleInfo"
      class="battle-info"
      :class="{hidden: shopOpen || planesOpen}"
      @check-victory="checkBattleEnd"
      @battle-end="openShop"
    />
    <mana-board
      ref="manaBoard"
      class="mana-board"
      :class="{hidden: shopOpen || planesOpen}"
      :disabled="isBattleEnding || isActionBusy"
      @match="processMatch"
      @turn-end="onTurnEnd"
    />
    <spell-info
      class="spell-info"
      :class="{hidden: shopOpen || planesOpen}"
    />
    <battle-shop
      class="shop"
      :class="{hidden: !shopOpen}"
      @close="commitFloor"
    />
    <icon-button
      icon="mdi-account-multiple"
      size="80"
      variant="hexa"
      class="team-button"
      :class="{hidden: !shopOpen}"
      @click="teamOpen = true"
    />
    <plane-selector
      v-if="planesOpen"
      :fade-in="game.floor > 0"
      @select="moveToPlane"
    />
    <icon-button
      icon="mdi-location-exit"
      size="60"
      variant="hexa"
      class="exit-button"
      @click="emits('move-to-screen', 'TitleScreen', ScreenTransition.FadeToBlack)"
    />
    <icon-button
      icon="mdi-cog"
      size="60"
      variant="hexa"
      class="settings-button"
    />
    <team-detail-dialog v-model="teamOpen" />
    <result-dialog
      v-model="resultsOpen"
      :defeat
      @leave="emits('move-to-screen', 'TitleScreen', ScreenTransition.FadeToBlack)"
      @continue="openShop"
    />
  </div>
</template>

<script setup lang="ts">
import BattleInfo from '@/components/BattleInfo.vue';
import BattleShop from '@/components/BattleShop.vue';
import IconButton from '@/components/IconButton.vue';
import ManaBoard from '@/components/ManaBoard.vue';
import PlaneSelector from '@/components/PlaneSelector.vue';
import ResultDialog from '@/components/ResultDialog.vue';
import SpellInfo from '@/components/SpellInfo.vue';
import TeamDetailDialog from '@/components/TeamDetailDialog.vue';
import { useGameStore } from '@/stores/gameStore';
import { useUnlockStore } from '@/stores/unlocksStore';
import type { BattleContext, HealAmount } from '@/types/BattleContext';
import type { ExtendedColor } from '@/types/Color';
import type { Rarity } from '@/types/creatures/Creature';
import { Effect } from '@/types/effects/Effect';
import { EffectTrigger } from '@/types/effects/EffectTrigger';
import { Game } from '@/types/Game';
import { buildPlane } from '@/types/planes/planes';
import { insertUnique } from '@/utils/ArrayUtils';
import { GameUtils } from '@/utils/GameUtils';
import { ScreenTransition } from '@/utils/ScreenTransition';
import { sleep } from '@/utils/TsUtils';
import { computed, onMounted, provide, ref, watch } from 'vue';

const game: Game = useGameStore().current!;
const shopOpen = ref<boolean>(false);
const teamOpen = ref<boolean>(false);
const planesOpen = ref<boolean>(false);
const resultsOpen = ref<boolean>(false);
const defeat = ref<boolean>(false);

const emits = defineEmits(['move-to-screen']);

const battleInfo = ref<InstanceType<typeof BattleInfo> | null>(null);
const manaBoard = ref<InstanceType<typeof ManaBoard> | null>(null);
const isBattleEnding = ref<boolean>(false);
const busyCount = ref<number>(0);
const isActionBusy = computed<boolean>(() => busyCount.value > 0);

async function checkBattleEnd() {
  if (isBattleEnding.value) return;
  if (!battleInfo.value) return;

  const allEnemiesDead = battleInfo.value.areAllEnemiesDead();
  const boardBusy = manaBoard.value?.isBusy() ?? false;

  if (allEnemiesDead && !boardBusy && !isActionBusy.value) {
    isBattleEnding.value = true;
    await GameUtils.broadcastEvent(battleContext, EffectTrigger.BATTLE_END, {});
    await sleep(1000);
    if (game.floor === GameUtils.FINAL_FLOOR) {
      resultsOpen.value = true;
    } else {
      openShop();
    }
  }
}

const battleContext: BattleContext = {
  game,
  async healTeam(amount: number) {
    if (GameUtils.countEffectActive(game, 'enemy.heal-block')) return;
    const overheal = game.hp + amount - GameUtils.getTotalHp(game);
    const healed = amount - overheal;
    await battleInfo.value?.healTeam(amount);
    if (healed)
      await GameUtils.broadcastEvent(battleContext, EffectTrigger.HEAL, { amount: healed });
    if (overheal > 0)
      await GameUtils.broadcastEvent(battleContext, EffectTrigger.OVERHEAL, { amount: overheal });
  },
  async damageTeam(amount: number) {
    await battleInfo.value?.damageTeam(amount);
  },
  async damageEnemy(damage: number, color: ExtendedColor = 'C', targetIndex?: number) {
    await battleInfo.value?.dealDamageToEnemy(damage, color, targetIndex);
  },
  async damageAllEnemies(damage: number, color: ExtendedColor = 'C') {
    await battleInfo.value?.dealDamageToAllEnemies(damage, color);
  },
  async healEnemy(amount: HealAmount, targetIndex?: number) {
    await battleInfo.value?.healEnemy(amount, targetIndex);
  },
  async healAllEnemies(amount: HealAmount) {
    await battleInfo.value?.healAllEnemies(amount);
  },
  async convertOrbs(count: number, toColor: ExtendedColor, fromColor?: ExtendedColor) {
    if (defeat.value) return false;
    if (GameUtils.countEffectActive(game, 'enemy.conversion-lock')) return false;
    if (count >= 3 && GameUtils.countEffectActive(game, 'shared.enhanced-conversion')) {
      count += 1;
    }
    const res = (await manaBoard.value?.convertOrbs(count, toColor, fromColor)) ?? false;
    await GameUtils.broadcastEvent(battleContext, EffectTrigger.CONVERSION, {
      color: toColor,
      amount: count,
    });
    return res;
  },
  async destroyOrbs(count: number, avoidColor?: ExtendedColor) {
    if (defeat.value) return false;
    if (GameUtils.countEffectActive(game, 'enemy.destruction-lock')) return false;
    if (count >= 4 && GameUtils.countEffectActive(game, 'shared.enhanced-destruction')) {
      count += 2;
    }
    const res = (await manaBoard.value?.destroyOrbs(count, avoidColor)) ?? false;
    await GameUtils.broadcastEvent(battleContext, EffectTrigger.DESTRUCTION, {
      color: avoidColor,
      amount: count,
    });
    return res;
  },
  async shuffleBoard() {
    if (defeat.value) return false;
    return (await manaBoard.value?.shuffleBoard()) ?? false;
  },
  async rechargeCreature(index: number, turns: number) {
    await battleInfo.value?.rechargeCreature(index, turns);
  },
  async rechargeArtifact(index: number, turns: number) {
    await battleInfo.value?.rechargeArtifact(index, turns);
  },
  async delayEnemy(turns: number, targetIndex?: number) {
    await battleInfo.value?.delayEnemy(turns, targetIndex);
  },
  async delayAllEnemies(turns: number) {
    await battleInfo.value?.delayAllEnemies(turns);
  },
  async executeEnemy(maxRarity?: Rarity, targetIndex?: number) {
    await battleInfo.value?.executeEnemy(maxRarity, targetIndex);
  },
  async executeAllEnemies(maxRarity?: Rarity) {
    await battleInfo.value?.executeAllEnemies(maxRarity);
  },
  canAct() {
    return !(manaBoard.value?.isBusy() || isBattleEnding.value || isActionBusy.value);
  },
  setBusy(busy: boolean) {
    if (busy) {
      busyCount.value++;
    } else {
      busyCount.value = Math.max(0, busyCount.value - 1);
      if (busyCount.value === 0) {
        checkBattleEnd();
      }
    }
  }
};

provide('battleContext', battleContext);

const backgroundImage = computed(() => `url(/planes/${buildPlane(game.plane).name}.jpg)`);

export interface MatchGroup {
  color: ExtendedColor;
  size: number;
}

const pendingMatches = new Set<Promise<void>>();

function processMatch(matches: MatchGroup[]) {
  const task = (async () => {
    const activeEffects: Effect[] = GameUtils.getActiveEffects(game);
    for (const match of matches) {
      const damage = GameUtils.computeMatchDamage(game, match);
      await battleInfo.value?.dealDamageToEnemy(damage, match.color);
      for (const effect of activeEffects) {
        if (effect.matchEffect) {
          await effect.matchEffect(battleContext, match);
        }
      }
    }
  })();
  pendingMatches.add(task);
  task.finally(() => pendingMatches.delete(task));
  return task;
}

async function waitForPendingMatches() {
  while (pendingMatches.size > 0) {
    await Promise.all([...pendingMatches]);
  }
}

async function onTurnEnd() {
  battleContext.setBusy(true);
  try {
    await waitForPendingMatches();
    await battleInfo.value?.teamInfo?.onTurnEnd();
    if (battleInfo.value?.areAllEnemiesDead()) {
      return;
    }
    await battleInfo.value?.enemyTurn();
  } finally {
    battleContext.setBusy(false);
  }
}

function openShop() {
  shopOpen.value = true;
}

async function commitFloor() {
  shopOpen.value = false;
  isBattleEnding.value = false;
  if (game.floor % 10 !== 0) {
    await GameUtils.nextFloor(game);
    useGameStore().saveGame();
    useUnlockStore().persist();
  } else {
    planesOpen.value = true;
  }
}

async function moveToPlane(plane: string) {
  game.plane = plane;
  insertUnique(useUnlockStore().get.planes, plane);
  await GameUtils.nextFloor(game);
  useGameStore().saveGame();
  useUnlockStore().persist();
  await battleContext.healTeam(GameUtils.getTotalHp(game));
  planesOpen.value = false;
}

watch(() => game.hp, (hp) => {
  if (hp <= 0 && !isBattleEnding.value) {
    isBattleEnding.value = true;
    defeat.value = true;
    setTimeout(() => {
      resultsOpen.value = true;
    }, 1000);
  }
});

onMounted(() => {
  if (game.floor === 0) {
    planesOpen.value = true;
  }
});
</script>

<style lang="scss" scoped>
.background {
  position: relative;
  overflow: hidden;

  .bg-layer {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    background-size: cover;
    background-repeat: no-repeat;
    pointer-events: none;
  }
}

.bg-fade-enter-active,
.bg-fade-leave-active {
  transition: opacity .75s ease-in-out;
}

.bg-fade-enter-from,
.bg-fade-leave-to {
  opacity: 0;
}

.general-info {
  position: absolute;
  top: 24px;
  left: 24px;
  font-size: 2rem;
  text-shadow: black 0 0 2px, black 0 0 2px, black 0 0 2px, black 0 0 2px, black 0 0 2px, black 0 0 2px, black 0 0 2px, black 0 0 2px;
}

.battle-info {
  position: absolute;
  top: 50%;
  left: 40px;
  transform: translateY(-50%);
  transition: left 1s ease-in-out;

  &.hidden {
    left: -100%;
  }
}

.mana-board {
  position: absolute;
  top: 48%;
  right: 64px;
  transform: translateY(-50%);
  transition: right 1s ease-in-out;

  &.hidden {
    right: -100%;
  }
}

.spell-info {
  position: absolute;
  bottom: 16px;
  right: calc(64px + 470px);
  transform: translateX(50%);
  transition: right 1s ease-in-out;

  &.hidden {
    right: -100%;
  }
}

.shop {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  transition: top 1s ease-in-out;

  &.hidden {
    top: -100%;
  }
}

.team-button {
  position: absolute;
  bottom: 20px;
  left: 20px;
  transition: bottom 1s ease-in-out;

  &.hidden {
    bottom: -10%;
  }
}

.exit-button {
  position: absolute;
  top: 20px;
  right: 16px;
}

.settings-button {
  position: absolute;
  top: 20px;
  right: 90px;
}
</style>
