<script setup>
import { RouterView } from "vue-router";
import Toast from "@/components/ui/Toast.vue";
import ConfirmDialog from "@/components/ui/ConfirmDialog.vue";
import LogoutStatus from "./components/LogoutStatus.vue";
import { useTheme } from "./composables/useTheme";

useTheme();
</script>

<template>
  <LogoutStatus />
  <Toast />
  <ConfirmDialog />
  <RouterView />
</template>
