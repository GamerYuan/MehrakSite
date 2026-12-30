<script setup>
import {
  ComboboxRoot,
  ComboboxAnchor,
  ComboboxInput,
  ComboboxTrigger,
  ComboboxPortal,
  ComboboxContent,
  ComboboxItem,
  ComboboxViewport,
  ComboboxEmpty,
} from "reka-ui";
import { ChevronDown } from "lucide-vue-next";
import { cn } from "@/lib/utils";

defineOptions({ inheritAttrs: false });
const props = defineProps({
  inputId: String,
  suggestions: /** @type {import("vue").PropType<(string | number)[]>} */ (Array),
  dropdown: Boolean,
  fluid: Boolean,
  invalid: Boolean,
  disabled: Boolean,
  placeholder: String,
  // Select supplies labels for its fixed options. Character search accepts free text.
  displayValue: /** @type {import("vue").PropType<(value: string | number) => string>} */ (
    Function
  ),
  focusOnHover: { type: Boolean, default: true },
});
const model = defineModel();
const emit = defineEmits(["complete"]);

function search(query) {
  if (!props.displayValue) {
    model.value = query;
    emit("complete", { query });
  }
}
</script>

<template>
  <ComboboxRoot
    v-model="model"
    :disabled="disabled"
    :ignore-filter="!displayValue"
    :highlight-on-hover="focusOnHover"
    :reset-search-term-on-blur="!!displayValue"
    :reset-search-term-on-select="!!displayValue"
    :open-on-click="!!displayValue"
  >
    <ComboboxAnchor
      :class="
        cn(
          'flex h-10 min-h-0 min-w-0 items-center rounded-md border border-input bg-background text-sm text-foreground shadow-xs focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30',
          fluid && 'w-full',
          invalid && 'border-destructive',
        )
      "
    >
      <ComboboxInput
        :id="inputId"
        v-bind="$attrs"
        :display-value="displayValue"
        :model-value="displayValue ? undefined : (model ?? '')"
        @update:model-value="search"
        :placeholder="placeholder"
        :aria-invalid="invalid"
        class="h-full min-h-0 min-w-0 flex-1 px-3 outline-none placeholder:text-muted-foreground"
      />
      <ComboboxTrigger
        v-if="dropdown"
        @click="emit('complete', { query: '' })"
        aria-label="Toggle suggestions"
        class="grid min-h-0 size-9 place-items-center text-muted-foreground"
      >
        <ChevronDown class="size-4" />
      </ComboboxTrigger>
    </ComboboxAnchor>
    <ComboboxPortal>
      <ComboboxContent
        position="popper"
        :side-offset="4"
        class="z-[1200] max-h-[min(18rem,var(--reka-combobox-content-available-height))] w-(--reka-combobox-trigger-width) overflow-y-auto rounded-md border border-border bg-popover p-1 text-sm text-popover-foreground shadow-md"
      >
        <ComboboxViewport>
          <ComboboxEmpty class="p-2 text-muted-foreground">No matches</ComboboxEmpty>
          <ComboboxItem
            v-for="item in suggestions"
            :key="item"
            :value="item"
            :text-value="displayValue ? displayValue(item) : String(item)"
            class="cursor-pointer rounded-sm px-2 py-1.5 outline-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-[state=checked]:font-semibold"
          >
            {{ displayValue ? displayValue(item) : String(item) }}
          </ComboboxItem>
        </ComboboxViewport>
      </ComboboxContent>
    </ComboboxPortal>
  </ComboboxRoot>
</template>
