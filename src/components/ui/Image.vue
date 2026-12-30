<script setup>
import { ref } from "vue";
import {
  DialogRoot,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogClose,
} from "reka-ui";
import { X, ZoomIn, ZoomOut, RotateCcw, RotateCw } from "lucide-vue-next";
defineProps({ src: String, alt: String, width: String, preview: Boolean });
const zoom = ref(1);
const angle = ref(0);
function reset() {
  zoom.value = 1;
  angle.value = 0;
}
</script>
<template>
  <DialogRoot v-if="preview" @update:open="reset">
    <DialogTrigger class="block w-full cursor-zoom-in" :aria-label="'Preview ' + alt">
      <img :src="src" :alt="alt" :width="width" />
    </DialogTrigger>
    <DialogPortal>
      <DialogOverlay class="fixed inset-0 z-50 bg-(--bg-overlay)" />
      <DialogContent
        :aria-describedby="undefined"
        class="fixed inset-4 z-50 flex flex-col items-center gap-3"
      >
        <DialogTitle class="sr-only">{{ alt }}</DialogTitle>
        <div
          class="flex gap-2 rounded-lg bg-background p-2 shadow-md [&_button]:rounded-md [&_button]:p-2 [&_button:hover]:bg-muted [&_button:disabled]:opacity-40"
        >
          <button type="button" aria-label="Rotate left" @click="angle -= 90"><RotateCcw /></button>
          <button type="button" aria-label="Rotate right" @click="angle += 90"><RotateCw /></button>
          <button type="button" aria-label="Zoom out" :disabled="zoom <= 0.5" @click="zoom -= 0.25">
            <ZoomOut />
          </button>
          <button type="button" aria-label="Zoom in" :disabled="zoom >= 4" @click="zoom += 0.25">
            <ZoomIn />
          </button>
          <DialogClose aria-label="Close preview"><X /></DialogClose>
        </div>
        <div class="flex min-h-0 w-full flex-1 overflow-auto">
          <div
            class="relative m-auto shrink-0 overflow-hidden [container-type:size]"
            :style="{ width: zoom * 100 + '%', height: zoom * 100 + '%' }"
          >
            <img
              class="absolute top-1/2 left-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 object-contain"
              :src="src"
              :alt="alt"
              :style="{
                width: angle % 180 ? '100cqh' : '100%',
                height: angle % 180 ? '100cqw' : '100%',
                transform: 'rotate(' + angle + 'deg)',
              }"
            />
          </div>
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
  <img v-else :src="src" :alt="alt" :width="width" />
</template>
