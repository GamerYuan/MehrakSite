<script setup>
import {
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectPortal,
  SelectContent,
  SelectViewport,
  SelectItem,
  SelectItemText,
  SelectItemIndicator,
} from "reka-ui";
import { Check, ChevronDown, LoaderCircle } from "lucide-vue-next";
import { computed } from "vue";
import { cn } from "@/lib/utils";
import AutoComplete from "./AutoComplete.vue";

defineOptions({ inheritAttrs: false });
const props = defineProps({
  inputId: String,
  options: Array,
  optionLabel: [String, Function],
  optionValue: String,
  placeholder: String,
  loading: Boolean,
  disabled: Boolean,
  fluid: Boolean,
  invalid: Boolean,
  filter: Boolean,
  focusOnHover: { type: Boolean, default: true },
  class: String,
});
const model = defineModel();

const choices = computed(() =>
  props.options.map((option) => ({
    option,
    value: option[props.optionValue],
    label:
      typeof props.optionLabel === "function"
        ? props.optionLabel(option)
        : option[props.optionLabel],
  })),
);

const labels = computed(() => new Map(choices.value.map(({ value, label }) => [value, label])));
const displayValue = (value) => labels.value.get(value) ?? "";
</script>

<template>
  <AutoComplete
    v-if="filter"
    v-bind="$attrs"
    v-model="model"
    :input-id="inputId"
    :suggestions="Array.from(labels.keys())"
    :display-value="displayValue"
    :focus-on-hover="focusOnHover"
    :placeholder="placeholder"
    :fluid="fluid"
    :disabled="disabled"
    :invalid="invalid"
    dropdown
  />
  <SelectRoot v-else v-model="model" :disabled="disabled">
    <SelectTrigger
      :id="inputId"
      v-bind="$attrs"
      :aria-label="$attrs['aria-label'] ?? (!inputId && !$attrs.id ? placeholder : undefined)"
      :aria-invalid="invalid"
      :class="
        cn(
          'flex h-10 min-h-0 min-w-0 items-center justify-between gap-2 rounded-md border border-input bg-background px-3 text-left text-sm text-foreground shadow-xs outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 data-placeholder:text-muted-foreground',
          fluid && 'w-full',
          invalid && 'border-destructive',
          $props.class,
        )
      "
    >
      <SelectValue :placeholder="placeholder" class="truncate">{{
        displayValue(model) || placeholder
      }}</SelectValue>
      <LoaderCircle v-if="loading" class="size-4 shrink-0 animate-spin" aria-hidden="true" />
      <ChevronDown v-else class="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
    </SelectTrigger>
    <SelectPortal>
      <SelectContent
        position="popper"
        :side-offset="4"
        class="z-[1200] max-h-[min(18rem,var(--reka-select-content-available-height))] min-w-(--reka-select-trigger-width) overflow-hidden rounded-md border border-border bg-popover text-sm text-popover-foreground shadow-md"
      >
        <SelectViewport class="p-1">
          <SelectItem
            v-for="({ value, label, option }, index) in choices"
            :key="index"
            :value="value"
            :text-value="label"
            class="relative flex cursor-pointer items-center rounded-sm py-1.5 pr-8 pl-2 outline-none data-highlighted:bg-accent data-highlighted:text-accent-foreground"
          >
            <SelectItemText><slot name="option" :option="option">{{ label }}</slot></SelectItemText>
            <SelectItemIndicator class="absolute right-2"
              ><Check class="size-4"
            /></SelectItemIndicator>
          </SelectItem>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>
