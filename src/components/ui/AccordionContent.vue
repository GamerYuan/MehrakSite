<script setup>
import { AccordionContent } from "reka-ui";
import { cn } from "@/lib/utils";
defineProps({ class: String });
</script>
<template>
  <AccordionContent :class="cn('pb-4 text-sm text-muted-foreground', $props.class)"
    ><slot
  /></AccordionContent>
</template>
