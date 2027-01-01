<script setup>
import { TabsContent } from "reka-ui";
import { cn } from "@/lib/utils";
defineProps({ class: String, value: { type: [String, Number], required: true } });
</script>
<template>
  <TabsContent :value="value" :class="cn('min-w-0 flex-1', $props.class)"><slot /></TabsContent>
</template>
