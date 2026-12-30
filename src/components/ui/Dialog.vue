<script setup>
import { watch } from "vue";
import {
  DialogRoot,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogClose,
} from "reka-ui";
import { X } from "lucide-vue-next";
import { cn } from "@/lib/utils";

defineOptions({ inheritAttrs: false });
const props = defineProps({
  visible: Boolean,
  modal: Boolean,
  blockScroll: Boolean,
  dismissableMask: Boolean,
  closeOnEscape: { type: Boolean, default: true },
  header: String,
  pt: Object,
  class: [String, Array, Object],
});
const emit = defineEmits(["update:visible", "hide", "after-hide"]);

watch(
  () => props.visible,
  (visible) => {
    if (!visible) {
      emit("hide");
      emit("after-hide");
    }
  },
  { flush: "post" },
);
</script>

<template>
  <DialogRoot
    :open="visible"
    :modal="modal || blockScroll"
    @update:open="emit('update:visible', $event)"
  >
    <DialogPortal>
      <DialogOverlay class="fixed inset-0 z-[1100] bg-[var(--surface-950)]/60 backdrop-blur-sm" />
      <DialogContent
        data-slot="dialog-content"
        :aria-describedby="undefined"
        v-bind="{ ...pt?.root, ...$attrs }"
        :class="
          cn(
            'fixed left-1/2 top-1/2 z-[1100] flex max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-xl border border-border bg-popover text-popover-foreground shadow-xl outline-none',
            props.class,
          )
        "
        @pointer-down-outside="!dismissableMask && $event.preventDefault()"
        @escape-key-down="!closeOnEscape && $event.preventDefault()"
      >
        <div data-slot="dialog-header" class="flex items-center justify-between gap-3 px-5 py-4">
          <DialogTitle :as-child="!!$slots.header" class="min-w-0 text-lg font-semibold">
            <slot name="header">{{ header }}</slot>
          </DialogTitle>
          <DialogClose
            aria-label="Close"
            class="grid min-h-0 size-8 shrink-0 cursor-pointer place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X class="size-4" />
          </DialogClose>
        </div>
        <div data-slot="dialog-body" class="min-h-0 overflow-y-auto px-5 pb-5">
          <slot />
        </div>
        <div
          v-if="$slots.footer"
          data-slot="dialog-footer"
          class="flex justify-end gap-2 px-5 pb-5"
        >
          <slot name="footer" />
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
