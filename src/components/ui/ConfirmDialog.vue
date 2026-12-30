<script setup>
import {
  AlertDialogRoot,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
} from "reka-ui";
import { TriangleAlert } from "lucide-vue-next";
import Button from "./Button.vue";
import { confirmation } from "./useConfirm";

function settle(accepted) {
  const request = confirmation.value;
  confirmation.value = undefined;
  return accepted ? request?.accept?.() : request?.reject?.();
}
</script>

<template>
  <AlertDialogRoot :open="!!confirmation" @update:open="!$event && settle(false)">
    <AlertDialogPortal>
      <AlertDialogOverlay
        class="fixed inset-0 z-[1200] bg-[var(--surface-950)]/60 backdrop-blur-sm"
      />
      <AlertDialogContent
        class="fixed left-1/2 top-1/2 z-[1200] grid max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-md overflow-y-auto overscroll-contain -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl border border-border bg-popover p-6 text-popover-foreground shadow-xl"
      >
        <AlertDialogTitle class="flex items-center gap-2 text-lg font-semibold">
          <TriangleAlert aria-hidden="true" class="size-5 text-[var(--warn)]" />
          {{ confirmation?.header }}
        </AlertDialogTitle>
        <AlertDialogDescription class="text-sm text-muted-foreground wrap-anywhere">
          {{ confirmation?.message }}
        </AlertDialogDescription>
        <div class="flex justify-end gap-2">
          <AlertDialogCancel as-child>
            <Button
              label="Cancel"
              severity="secondary"
              outlined
              v-bind="confirmation?.rejectProps"
            />
          </AlertDialogCancel>
          <Button label="Confirm" v-bind="confirmation?.acceptProps" @click="settle(true)" />
        </div>
      </AlertDialogContent>
    </AlertDialogPortal>
  </AlertDialogRoot>
</template>
