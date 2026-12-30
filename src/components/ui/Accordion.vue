<script setup>
import { AccordionRoot } from "reka-ui";
import { cn } from "@/lib/utils";
defineProps({ class: String });
</script>
<template>
  <AccordionRoot :class="cn('w-full', $props.class)"><slot /></AccordionRoot>
</template>
