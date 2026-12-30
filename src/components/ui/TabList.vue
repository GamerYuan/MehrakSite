<script setup>
import { TabsList } from "reka-ui";
import { cn } from "@/lib/utils";
defineProps({ class: String });
</script>
<template>
  <TabsList
    :class="
      cn(
        'inline-flex max-w-full items-center gap-1 self-start overflow-x-auto rounded-lg bg-muted p-1 text-muted-foreground',
        $props.class,
      )
    "
    ><slot
  /></TabsList>
</template>
