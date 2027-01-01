<script setup>
import { CircleCheck, Info, Loader2, OctagonX, TriangleAlert, X } from "lucide-vue-next";
import { Toaster as Sonner } from "vue-sonner";
import "vue-sonner/style.css";
import { useTheme } from "@/composables/useTheme";

const { theme } = useTheme();
</script>

<template>
  <Sonner
    class="toaster group"
    :theme="theme"
    :style="{
      '--normal-bg': 'var(--bg-surface)',
      '--normal-text': 'var(--text-primary)',
      '--normal-border': 'var(--border-primary)',
      '--border-radius': 'var(--radius-lg)',
    }"
  >
    <template #success-icon><CircleCheck class="size-4" /></template>
    <template #info-icon><Info class="size-4" /></template>
    <template #warning-icon><TriangleAlert class="size-4" /></template>
    <template #error-icon><OctagonX class="size-4" /></template>
    <template #loading-icon
      ><div><Loader2 class="size-4 animate-spin" /></div
    ></template>
    <template #close-icon><X class="size-4" /></template>
  </Sonner>
</template>
