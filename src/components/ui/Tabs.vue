<script setup>
import { TabsRoot } from "reka-ui";
defineProps({ value: { type: [String, Number], required: true } });
defineEmits(["update:value"]);
</script>
<template>
  <TabsRoot
    :model-value="value"
    :unmount-on-hide="false"
    @update:model-value="$emit('update:value', $event)"
    data-slot="tabs"
    class="flex min-w-0 flex-col gap-2"
    ><slot
  /></TabsRoot>
</template>
