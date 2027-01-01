<script setup>
import {
  NumberFieldRoot,
  NumberFieldInput,
  NumberFieldIncrement,
  NumberFieldDecrement,
} from "reka-ui";
import { Minus, Plus } from "lucide-vue-next";
import { cn } from "@/lib/utils";

defineOptions({ inheritAttrs: false });
defineProps({
  inputId: String,
  id: String,
  fluid: Boolean,
  class: String,
  min: Number,
  max: Number,
  minFractionDigits: { type: Number, default: 0 },
  maxFractionDigits: { type: Number, default: 0 },
  showButtons: Boolean,
  invalid: Boolean,
});
const model = defineModel();
const buttonClass =
  "grid min-h-0 h-full w-10 shrink-0 place-items-center rounded-md hover:bg-accent hover:text-accent-foreground disabled:opacity-50";
</script>

<template>
  <NumberFieldRoot
    :model-value="model ?? null"
    @update:model-value="model = $event ?? null"
    :min="min"
    :max="max"
    :step-snapping="!maxFractionDigits"
    :format-options="{
      minimumFractionDigits: minFractionDigits,
      maximumFractionDigits: maxFractionDigits,
    }"
    :class="
      cn(
        'flex h-10 min-w-0 items-center rounded-md border border-input bg-background text-sm text-foreground shadow-xs focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30',
        fluid && 'w-full',
        invalid && 'border-destructive',
        $props.class,
      )
    "
  >
    <NumberFieldDecrement v-if="showButtons" :class="buttonClass" aria-label="Decrease"
      ><Minus class="size-4"
    /></NumberFieldDecrement>
    <NumberFieldInput
      :id="inputId ?? id"
      v-bind="$attrs"
      :aria-invalid="invalid"
      :class="cn('min-h-0 min-w-0 flex-1 px-3 outline-none', showButtons && 'text-center')"
    />
    <NumberFieldIncrement v-if="showButtons" :class="buttonClass" aria-label="Increase"
      ><Plus class="size-4"
    /></NumberFieldIncrement>
  </NumberFieldRoot>
</template>
