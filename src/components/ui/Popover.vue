<script setup>
import { ref, shallowRef } from "vue";
import { PopoverRoot, PopoverAnchor, PopoverPortal, PopoverContent } from "reka-ui";
import { cn } from "@/lib/utils";

defineOptions({ inheritAttrs: false });
const props = defineProps({ class: [String, Array, Object] });
const open = ref(false);
const anchor = shallowRef();

function toggle(event) {
  anchor.value = event.currentTarget;
  open.value = !open.value;
}

defineExpose({ toggle });
</script>

<template>
  <PopoverRoot v-model:open="open">
    <PopoverAnchor :reference="anchor" class="hidden" />
    <PopoverPortal>
      <PopoverContent
        v-bind="$attrs"
        :class="
          cn(
            'z-[1150] max-h-(--reka-popover-content-available-height) overflow-y-auto max-w-[calc(100vw-2rem)] rounded-lg border border-border bg-popover p-4 text-popover-foreground shadow-md outline-none',
            props.class,
          )
        "
        :side-offset="6"
        :collision-padding="12"
        align="end"
        @interact-outside="anchor?.contains($event.target) && $event.preventDefault()"
        @escape-key-down="anchor?.focus()"
      >
        <slot />
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
