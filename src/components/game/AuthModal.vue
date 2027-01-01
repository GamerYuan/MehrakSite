<script setup>
import Button from "@/components/ui/Button.vue";
import Dialog from "@/components/ui/Dialog.vue";
import Alert from "@/components/ui/Alert.vue";
import Password from "@/components/ui/Password.vue";
import { useGameViewInject } from "../../composables/game/injectKey";

const gv = useGameViewInject();

const handleVisibleUpdate = (value) => {
  if (value) gv.showAuthModal = true;
  else gv.closeAuthModal();
};

const handleHide = () => {
  if (!gv.showAuthModal) gv.clearAuthForm();
};
</script>

<template>
  <Dialog
    :visible="gv.showAuthModal"
    @update:visible="handleVisibleUpdate"
    @hide="handleHide"
    modal
    header="Profile Authentication Required"
    :style="{ width: 'min(25rem, calc(100vw - 2rem))' }"
  >
    <p class="auth-context">
      Card generation is paused. Authenticate profile
      <strong>#{{ gv.authProfileId }}</strong> to retry automatically.
    </p>

    <form @submit.prevent="gv.handleAuth()">
      <div class="flex flex-col gap-4">
        <div class="flex flex-col gap-2">
          <label for="profile-passphrase">Passphrase</label>
          <Password
            inputId="profile-passphrase"
            v-model="gv.authPassphrase"
            required
            :feedback="false"
            toggleMask
            fluid
          />
        </div>

        <Alert v-if="gv.authError" severity="error">{{ gv.authError }}</Alert>

        <div class="flex justify-end gap-2">
          <Button
            type="button"
            label="Cancel"
            severity="secondary"
            @click="handleVisibleUpdate(false)"
          />
          <Button
            type="submit"
            :label="gv.authLoading ? 'Authenticating...' : 'Authenticate'"
            :loading="gv.authLoading"
          />
        </div>
      </div>
    </form>
  </Dialog>
</template>

<style scoped>
.auth-context {
  margin: 0 0 1rem;
  padding: 0.75rem;
  color: var(--text-secondary);
  background: var(--bg-surface-raised);
  border-radius: var(--radius-sm);
}
</style>
