<script setup>
import { TabsTrigger } from "reka-ui";
import { cn } from "@/lib/utils";
defineProps({ class: String, value: { type: [String, Number], required: true } });
</script>
<template>
  <TabsTrigger
    :value="value"
    :class="
      cn(
        'inline-flex items-center justify-center gap-2 whitespace-nowrap min-h-0 rounded-md px-3 py-1.5 text-sm font-medium transition-colors hover:text-foreground data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm',
        $props.class,
      )
    "
    ><slot
  /></TabsTrigger>
</template>
