<script setup>
import { RouterView } from "vue-router";
import Toaster from "@/components/ui/sonner/Sonner.vue";
import ConfirmDialog from "@/components/ui/ConfirmDialog.vue";
import LogoutStatus from "./components/LogoutStatus.vue";
import { useTheme } from "./composables/useTheme";

useTheme();
</script>

<template>
  <LogoutStatus />
  <Toaster />
  <ConfirmDialog />
  <RouterView />
</template>
