<script setup>
import { ref } from "vue";
import { Eye, EyeOff } from "lucide-vue-next";
import { cn } from "@/lib/utils";
import InputText from "./InputText.vue";

defineOptions({ inheritAttrs: false });
defineProps({
  inputId: String,
  inputProps: Object,
  inputClass: String,
  toggleMask: Boolean,
  feedback: Boolean,
  fluid: Boolean,
});
const model = defineModel();
const visible = ref(false);
</script>

<template>
  <div :class="cn('relative', fluid && 'w-full')">
    <InputText
      :id="inputId"
      v-bind="{ ...$attrs, ...inputProps }"
      v-model="model"
      :type="visible ? 'text' : 'password'"
      :class="cn(toggleMask && 'pr-10', inputClass)"
      :fluid="fluid"
    />
    <button
      v-if="toggleMask"
      type="button"
      class="absolute inset-y-0 right-0 grid w-10 place-items-center rounded-md text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      :aria-label="visible ? 'Hide password' : 'Show password'"
      @click="visible = !visible"
    >
      <component :is="visible ? EyeOff : Eye" class="size-4" aria-hidden="true" />
    </button>
  </div>
</template>
