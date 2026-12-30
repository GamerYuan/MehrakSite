<script setup>
import { Toaster } from "vue-sonner";
import "vue-sonner/style.css";
import { useTheme } from "@/composables/useTheme";

const { theme } = useTheme();
</script>

<template>
  <Toaster
    :theme="theme"
    position="top-right"
    close-button
    :style="{
      '--normal-bg': 'var(--bg-surface)',
      '--normal-text': 'var(--text-primary)',
      '--normal-border': 'var(--border-primary)',
    }"
  />
</template>
