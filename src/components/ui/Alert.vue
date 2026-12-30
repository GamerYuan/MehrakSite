<script setup>
defineProps({ severity: String });
const colors = {
  error: "bg-(--danger-soft) text-destructive",
  warn: "bg-(--warn-soft) text-(--warn)",
  success: "bg-(--success-soft) text-(--success)",
  info: "bg-(--info-soft) text-(--info)",
};
</script>
<template>
  <div
    data-slot="alert"
    :role="severity === 'error' ? 'alert' : 'status'"
    class="w-full rounded-lg border border-current/20 px-4 py-3 text-sm"
    :class="colors[severity]"
  >
    <slot />
  </div>
</template>
