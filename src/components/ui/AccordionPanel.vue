<script setup>
import { AccordionItem } from "reka-ui";
import { cn } from "@/lib/utils";
defineProps({ class: String, value: { type: String, required: true } });
</script>
<template>
  <AccordionItem :value="value" :class="cn('border-b border-border last:border-b-0', $props.class)"
    ><slot
  /></AccordionItem>
</template>
