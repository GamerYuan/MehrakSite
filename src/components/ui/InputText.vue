<script setup>
import { cn } from "@/lib/utils";

defineOptions({ inheritAttrs: false });
defineProps({ fluid: Boolean, class: String });
const model = defineModel();
</script>

<template>
  <input
    v-model="model"
    v-bind="$attrs"
    :class="
      cn(
        'h-10 min-h-0 min-w-0 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-xs outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive',
        fluid && 'w-full',
        $props.class,
      )
    "
  />
</template>
