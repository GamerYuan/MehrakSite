<script setup>
import { Check } from "lucide-vue-next";
import { CheckboxIndicator, CheckboxRoot } from "reka-ui";
import { computed } from "vue";

const props = defineProps({ binary: Boolean, value: [String, Number], inputId: String });
const model = defineModel();
const checked = computed({
  get: () => (props.binary ? Boolean(model.value) : Boolean(model.value?.includes(props.value))),
  set(value) {
    if (props.binary) {
      model.value = value;
      return;
    }
    const items = model.value ?? [];
    model.value = value ? [...items, props.value] : items.filter((item) => item !== props.value);
  },
});
</script>

<template>
  <CheckboxRoot
    :id="inputId"
    v-model="checked"
    class="grid size-4 shrink-0 place-items-center rounded border border-input bg-background shadow-xs outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
  >
    <CheckboxIndicator><Check class="size-3.5" aria-hidden="true" /></CheckboxIndicator>
  </CheckboxRoot>
</template>
