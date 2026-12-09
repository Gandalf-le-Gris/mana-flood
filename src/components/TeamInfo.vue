<template>
  <div>
    <div class="d-flex flex-column justify-center">
      <health-bar
        class="health-bar position-relative"
        ref="healthBar"
      />
      <div class="team">
        <div
          v-for="(creature, index) in team"
          :key="index"
          class="d-flex justify-center"
        >
          <div
            class="portrait-wrapper"
            :class="{ 'can-activate': canActivate(index) }"
            @click="triggerAbility(index)"
          >
            <character-portrait
              :ref="(el) => setCreatureRef(el, index)"
              :character="creature"
              :cooldown="game.cooldowns?.[index]"
              :is-ready="canActivate(index)"
              :index
            />
          </div>
        </div>
      </div>
      <div class="team artifacts">
        <div
          v-for="(artifact, index) in artifacts"
          :key="index"
        >
          <div
            class="portrait-wrapper"
            :class="{ 'can-activate': canActivateArtifact(index) }"
            @click="triggerArtifactAbility(index)"
          >
            <artifact-portrait
              :ref="(el) => setArtifactRef(el, index)"
              :artifact
              :cooldown="game.artifactCooldowns?.[index]"
              :is-ready="canActivateArtifact(index)"
            />
          </div>
        </div>
      </div>
      <div class="team enchantments">
        <div
          v-for="(enchantment, index) in enchantments"
          :key="index"
        >
          <enchantment-portrait :enchantment />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useGameStore } from '@/stores/gameStore';
import type { Artifact } from '@/types/artifacts/Artifact';
import { buildArtifact } from '@/types/artifacts/artifacts';
import type { BattleContext } from '@/types/BattleContext';
import type { Creature } from '@/types/creatures/Creature';
import { buildCreature } from '@/types/creatures/creatures';
import { EffectTrigger } from '@/types/effects/EffectTrigger.ts';
import type { Enchantment } from '@/types/enchantments/Enchantment.ts';
import { buildEnchantment } from '@/types/enchantments/enchantments.ts';
import type { Game } from '@/types/Game';
import { CreatureUtils } from '@/utils/CreatureUtils';
import { GameUtils } from '@/utils/GameUtils.ts';
import { computed, inject, ref } from 'vue';
import ArtifactPortrait from './ArtifactPortrait.vue';
import CharacterPortrait from './CharacterPortrait.vue';
import EnchantmentPortrait from './EnchantmentPortrait.vue';
import HealthBar from './HealthBar.vue';

const game: Game = useGameStore().current!;
const battleContext = inject<BattleContext | null>('battleContext', null);

if (!game.cooldowns) {
  game.cooldowns = [0, 0, 0, 0, 0];
}
if (!game.artifactCooldowns) {
  game.artifactCooldowns = [0, 0, 0, 0, 0];
}

const healthBar = ref<InstanceType<typeof HealthBar> | null>(null);
const creatureRefs = ref<(InstanceType<typeof CharacterPortrait> | null)[]>([]);
const artifactRefs = ref<(InstanceType<typeof ArtifactPortrait> | null)[]>([]);

function setCreatureRef(el: any, index: number) {
  creatureRefs.value[index] = el;
}

function setArtifactRef(el: any, index: number) {
  artifactRefs.value[index] = el;
}

const team = computed<(Creature | null)[]>(() => game.team.map(c => c ? buildCreature(c) : null));
const artifacts = computed<(Artifact | null)[]>(() => game.artifacts.map(c => c ? buildArtifact(c) : null));
const enchantments = computed<(Enchantment | null)[]>(() => game.enchantments.map(c => c ? buildEnchantment(c) : null));

async function onTurnEnd() {
  if (game.cooldowns) {
    for (let i = 0; i < game.cooldowns.length; i++) {
      if (game.cooldowns[i] > 0) {
        game.cooldowns[i]--;
      }
    }
  }
  if (game.artifactCooldowns) {
    for (let i = 0; i < game.artifactCooldowns.length; i++) {
      if (game.artifactCooldowns[i] > 0) {
        game.artifactCooldowns[i]--;
      }
    }
  }

  if (battleContext) {
    await GameUtils.broadcastEvent(battleContext, EffectTrigger.TURN_END, {});
  }
}

function canActivate(index: number): boolean {
  if (!battleContext || !battleContext.canAct()) return false;
  const creature = team.value[index];
  if (!creature?.activatedAbility) return false;
  if (GameUtils.countEffectActive(game, 'enemy.creature-lock')) return false;
  return (game.cooldowns?.[index] ?? 0) <= 0 && creature?.activatedAbility.condition(game, { sourceIndex: index });
}

function canActivateArtifact(index: number): boolean {
  if (!battleContext || !battleContext.canAct()) return false;
  const artifact = artifacts.value[index];
  if (!artifact?.activatedAbility) return false;
  if (GameUtils.countEffectActive(game, 'enemy.artifact-lock')) return false;
  return (game.artifactCooldowns?.[index] ?? 0) <= 0 && artifact?.activatedAbility.condition(game, { sourceIndex: index });
}

async function triggerAbility(index: number) {
  if (!canActivate(index) || !battleContext) return;
  const creature = team.value[index];
  if (!creature?.activatedAbility) return;

  battleContext.setBusy(true);
  try {
    const ability = creature.activatedAbility;
    game.cooldowns[index] = ability.cooldown;
    await ability.execute(battleContext, { sourceIndex: index, sourceType: 'creature' });
  } finally {
    battleContext.setBusy(false);
  }
}

async function triggerArtifactAbility(index: number) {
  if (!canActivateArtifact(index) || !battleContext) return;
  const artifact = artifacts.value[index];
  if (!artifact?.activatedAbility) return;

  battleContext.setBusy(true);
  try {
    const ability = artifact.activatedAbility;
    game.artifactCooldowns[index] = ability.cooldown;
    await ability.execute(battleContext, { sourceIndex: index, sourceType: 'artifact' });
    await GameUtils.broadcastEvent(battleContext, EffectTrigger.ARTIFACT, { sourceIndex: index });
  } finally {
    battleContext.setBusy(false);
  }
}

async function takeDamage(damage: number) {
  if (
    damage >= game.hp
    && game.hp >= GameUtils.getTotalHp(game) * .3
    && GameUtils.countEffectActive(game, 'team.sturdy')
  ) {
    damage = game.hp - 1;
  }
  game.hp -= damage;
  CreatureUtils.visualDamage(damage, 'C', healthBar.value?.$el);
}

async function heal(amount: number) {
  if (amount > 0) {
    game.hp = Math.min(GameUtils.getTotalHp(game), game.hp + amount);
    CreatureUtils.visualDamage(amount, 'G', healthBar.value?.$el);
  }
}

async function rechargeCreature(index: number, turns: number) {
  if (turns < 0 && GameUtils.countEffectActive(game, 'team.delay-immunity')) return;
  if (game.cooldowns[index] != undefined) {
    game.cooldowns[index] = Math.max(0, game.cooldowns[index] - turns);
  }
  if (team.value[index]) {
    await creatureRefs.value[index]?.triggerRecharge();
  }
}

async function rechargeArtifact(index: number, turns: number) {
  if (turns < 0 && GameUtils.countEffectActive(game, 'team.delay-immunity')) return;
  if (game.artifactCooldowns[index] != undefined) {
    game.artifactCooldowns[index] = Math.max(0, game.artifactCooldowns[index] - turns);
  }
  if (artifacts.value[index]) {
    await artifactRefs.value[index]?.triggerRecharge();
  }
}

defineExpose({ takeDamage, heal, rechargeCreature, rechargeArtifact, onTurnEnd });
</script>

<style lang="scss" scoped>
.health-bar {
  width: -webkit-fit-content;
  margin: 0 auto 32px;
}

.team {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;

  &.artifacts > * {
    margin: 8px 20px 0;
  }

  &.enchantments > * {
    margin: 20px 10px 0;
  }
}

.portrait-wrapper {
  position: relative;
  transition: transform 0.2s ease;

  &.can-activate {
    cursor: pointer;

    &:hover {
      transform: scale(1.05);
    }
  }
}
</style>
