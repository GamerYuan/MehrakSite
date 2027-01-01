<script setup>
import { ref } from "vue";
import { ChevronsLeftRight } from "lucide-vue-next";
const position = ref(50);
defineProps({ ariaLabel: String });
</script>
<template>
  <div
    class="relative isolate shrink-0 overflow-hidden rounded-md focus-within:ring-2 focus-within:ring-ring [&_img]:size-full [&_img]:object-contain"
  >
    <div class="absolute inset-0" :style="{ clipPath: 'inset(0 ' + (100 - position) + '% 0 0)' }">
      <slot name="left" />
    </div>
    <div class="absolute inset-0" :style="{ clipPath: 'inset(0 0 0 ' + position + '%)' }">
      <slot name="right" />
    </div>
    <div
      class="absolute inset-y-0 flex w-0.5 items-center justify-center bg-primary"
      :style="{ left: position + '%' }"
    >
      <ChevronsLeftRight
        aria-hidden="true"
        class="size-10 shrink-0 rounded-full border-2 border-primary bg-background p-2 shadow-md"
      />
    </div>
    <input
      type="range"
      v-model.number="position"
      :aria-label="ariaLabel"
      class="absolute inset-0 size-full cursor-ew-resize opacity-0"
    />
  </div>
</template>
