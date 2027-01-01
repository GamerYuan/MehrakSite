<script setup>
defineProps({ value: String, severity: String });
</script>
<template>
  <span
    data-slot="badge"
    class="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium"
    :class="
      severity === 'info'
        ? 'bg-(--info-soft) text-(--info)'
        : 'bg-secondary text-secondary-foreground'
    "
    ><slot>{{ value }}</slot></span
  >
</template>
