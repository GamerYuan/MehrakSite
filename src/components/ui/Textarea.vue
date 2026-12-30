<script setup>
import { cn } from "@/lib/utils";

defineOptions({ inheritAttrs: false });
defineProps({ fluid: Boolean, class: String });
const model = defineModel();
</script>

<template>
  <textarea
    v-model="model"
    v-bind="$attrs"
    :class="
      cn(
        'min-h-16 w-full min-w-0 resize-y rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground shadow-xs outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive',
        $props.class,
      )
    "
  />
</template>
