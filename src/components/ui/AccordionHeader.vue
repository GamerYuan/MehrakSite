<script setup>
import { AccordionHeader, AccordionTrigger } from "reka-ui";
import { ChevronDown } from "lucide-vue-next";
</script>
<template>
  <AccordionHeader class="flex">
    <AccordionTrigger
      class="flex flex-1 items-center justify-between gap-4 py-4 text-left text-sm font-medium hover:underline [&[data-state=open]>svg]:rotate-180"
    >
      <slot /><ChevronDown
        aria-hidden="true"
        class="size-4 shrink-0 text-muted-foreground transition-transform"
      />
    </AccordionTrigger>
  </AccordionHeader>
</template>
