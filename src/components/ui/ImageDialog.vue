<script setup>
import { DialogDescription } from "reka-ui";
import { ref } from "vue";
import { ZoomIn, ZoomOut } from "lucide-vue-next";
import Dialog from "@/components/ui/Dialog.vue";

const zoomed = ref(false);
const props = defineProps({
  visible: Boolean,
  title: { type: String, required: true },
  description: { type: String, required: true },
  src: { type: String, required: true },
  alt: { type: String, required: true },
});

const emit = defineEmits(["update:visible"]);
</script>

<template>
  <Dialog
    :visible="props.visible"
    modal
    dismissable-mask
    block-scroll
    close-on-escape
    :header="title"
    :aria-describedby="`${$attrs.id || 'image-dialog'}-description`"
    class="image-dialog"
    @update:visible="emit('update:visible', $event)"
  >
    <img
      class="image-dialog__image"
      :class="{ 'image-dialog__image--zoomed': zoomed }"
      :src="src"
      :alt="alt"
    />
    <template #footer>
      <button
        type="button"
        class="inline-flex cursor-pointer items-center gap-2 rounded-md border border-input px-3 text-sm hover:bg-accent"
        @click="zoomed = !zoomed"
      >
        <component :is="zoomed ? ZoomOut : ZoomIn" class="size-4" aria-hidden="true" />
        {{ zoomed ? "Fit to width" : "Zoom in" }}
      </button>
    </template>
    <DialogDescription
      :id="`${$attrs.id || 'image-dialog'}-description`"
      class="image-dialog__description"
    >
      {{ description }}
    </DialogDescription>
  </Dialog>
</template>

<style>
.image-dialog {
  width: min(76rem, calc(100vw - 2rem));
  max-height: calc(100svh - 2rem);
}

.image-dialog [data-slot="dialog-body"] {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  overscroll-behavior: contain;
  min-height: 0;
  gap: var(--space-4);
}

.image-dialog__image {
  display: block;
  width: 100%;
  height: auto;
  border-radius: var(--radius-lg);
  background: var(--bg-surface-sunken);
}

.image-dialog__image--zoomed {
  width: max(200%, 72rem);
  max-width: none;
}

.image-dialog__description {
  margin: 0;
  color: var(--text-secondary);
}
</style>
