<script setup>
import AppIcon from "@/components/ui/AppIcon.vue";
import Button from "@/components/ui/Button.vue";
import Dialog from "@/components/ui/Dialog.vue";
import InputNumber from "@/components/ui/InputNumber.vue";
import InputText from "@/components/ui/InputText.vue";
import { useGameViewInject } from "../../composables/game/injectKey";

const gv = useGameViewInject();
</script>

<template>
  <Dialog
    v-model:visible="gv.showEditStatModal"
    modal
    header="Edit Character Stats"
    :style="{ width: 'min(30rem, calc(100vw - 2rem))' }"
  >
    <div class="relative">
      <div
        v-if="gv.editStatFetching"
        class="absolute inset-0 z-10 flex items-center justify-center rounded-(--radius-lg) bg-(--bg-overlay)"
      >
        <AppIcon name="spinner" class="animate-spin text-xl" />
      </div>
      <form @submit.prevent="gv.handleStatSubmit()">
        <div class="flex flex-col gap-4">
          <div class="flex flex-col gap-2">
            <label for="stat-char">Character Name</label>
            <InputText id="stat-char" :modelValue="gv.editStatCharacter" disabled fluid />
          </div>
          <div class="flex flex-col gap-2">
            <label for="stat-base">Base Stat (HP)</label>
            <div class="flex gap-2">
              <InputNumber
                id="stat-base"
                v-model="gv.editStatBase"
                :minFractionDigits="0"
                :maxFractionDigits="5"
                fluid
                class="flex-1"
              />
              <Button
                type="button"
                icon="trash"
                severity="danger"
                text
                @click="gv.editStatBase = null"
                aria-label="Clear base stat"
              />
            </div>
          </div>
          <div class="flex flex-col gap-2">
            <label for="stat-max">Max Ascension Value (HP)</label>
            <div class="flex gap-2">
              <InputNumber
                id="stat-max"
                v-model="gv.editStatMax"
                :minFractionDigits="0"
                :maxFractionDigits="5"
                fluid
                class="flex-1"
              />
              <Button
                type="button"
                icon="trash"
                severity="danger"
                text
                @click="gv.editStatMax = null"
                aria-label="Clear max ascension value"
              />
            </div>
          </div>
          <div class="flex justify-end gap-2 mt-2">
            <Button
              type="button"
              label="Cancel"
              severity="secondary"
              @click="gv.showEditStatModal = false"
            />
            <Button type="submit" label="Update" :loading="gv.editStatLoading" />
          </div>
        </div>
      </form>
    </div>
  </Dialog>
</template>
