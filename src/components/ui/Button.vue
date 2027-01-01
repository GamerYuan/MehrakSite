<script setup>
import { computed } from "vue";
import { Primitive } from "reka-ui";
import { cn } from "@/lib/utils";
import AppIcon from "./AppIcon.vue";
import { buttonVariants } from "./buttonVariants";

const props = defineProps({
  label: String,
  icon: String,
  loading: Boolean,
  disabled: Boolean,
  variant: String,
  severity: String,
  size: String,
  rounded: Boolean,
  outlined: Boolean,
  text: Boolean,
  fluid: Boolean,
  class: String,
  type: { type: String, default: "button" },
});
const variant = computed(() => {
  if (props.variant) return props.variant;
  if (props.text) return "ghost";
  if (props.outlined) return "outline";
  return { danger: "destructive", secondary: "secondary" }[props.severity] || "default";
});
const tones = {
  danger: "text-destructive hover:text-destructive hover:bg-(--danger-soft)",
  warn: "text-(--warn) hover:text-(--warn) hover:bg-(--warn-soft)",
  success: "text-(--success) hover:text-(--success) hover:bg-(--success-soft)",
  info: "text-(--info) hover:text-(--info) hover:bg-(--info-soft)",
};
</script>
<template>
  <Primitive
    as="button"
    data-slot="button"
    :type="type"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
    :class="
      cn(
        buttonVariants({
          variant,
          size:
            !label && !$slots.default
              ? size === 'small'
                ? 'icon-sm'
                : 'icon'
              : size === 'small'
                ? 'sm'
                : 'default',
        }),
        'cursor-pointer',
        rounded && 'rounded-full',
        fluid && 'w-full',
        (outlined || text) && tones[severity],
        props.class,
      )
    "
  >
    <AppIcon
      v-if="loading || icon"
      :name="loading ? 'spinner' : icon"
      :class="{ 'animate-spin': loading }"
    />
    <slot>{{ label }}</slot>
  </Primitive>
</template>
