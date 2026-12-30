<script setup>
import { computed, ref, watch } from "vue";
import Button from "@/components/ui/Button.vue";
import Checkbox from "@/components/ui/Checkbox.vue";
import Dialog from "@/components/ui/Dialog.vue";
import Separator from "@/components/ui/Separator.vue";
import InputText from "@/components/ui/InputText.vue";
import Select from "@/components/ui/Select.vue";
import Textarea from "@/components/ui/Textarea.vue";
import Alert from "@/components/ui/Alert.vue";
import { canManageGame, gameOptions } from "../../configs/gameMeta";

const props = defineProps({
  visible: Boolean,
  doc: Object,
  isEditing: Boolean,
  userInfo: Object,
  saving: Boolean,
});

const emit = defineEmits(["update:visible", "save"]);

const form = ref({
  name: "",
  description: "",
  game: "Genshin",
  parameters: [],
  examples: [],
});

const newParam = ref({
  name: "",
  type: "text",
  description: "",
  required: false,
});

const newExample = ref("");

const paramTypeOptions = [
  { label: "text", value: "text" },
  { label: "number", value: "number" },
  { label: "boolean", value: "boolean" },
  { label: "server", value: "server" },
];

const authorizedGameOptions = computed(() =>
  gameOptions.filter((option) => canManageGame(props.userInfo, option.value)),
);
const canSubmit = computed(
  () =>
    authorizedGameOptions.value.length > 0 &&
    authorizedGameOptions.value.some((option) => option.value === form.value.game),
);

const resetForm = () => {
  form.value = {
    name: "",
    description: "",
    game: "Genshin",
    parameters: [],
    examples: [],
  };
  newParam.value = { name: "", type: "text", description: "", required: false };
  newExample.value = "";
};

watch(
  () => props.visible,
  (visible) => {
    if (visible) {
      if (props.doc && props.isEditing) {
        form.value = {
          name: props.doc.name || "",
          description: props.doc.description || "",
          game: props.doc.game || "Genshin",
          parameters: props.doc.parameters ? [...props.doc.parameters] : [],
          examples: props.doc.examples ? [...props.doc.examples] : [],
        };
      } else {
        resetForm();
        form.value.game = authorizedGameOptions.value[0]?.value || "";
      }
    }
  },
);

const addParameter = () => {
  if (!newParam.value.name.trim()) return;
  form.value.parameters.push({
    name: newParam.value.name.trim(),
    type: newParam.value.type,
    description: newParam.value.description.trim(),
    required: newParam.value.required,
  });
  newParam.value = { name: "", type: "text", description: "", required: false };
};

const removeParameter = (index) => {
  form.value.parameters.splice(index, 1);
};

const addExample = () => {
  if (!newExample.value.trim()) return;
  form.value.examples.push(newExample.value.trim());
  newExample.value = "";
};

const removeExample = (index) => {
  form.value.examples.splice(index, 1);
};

const handleSubmit = () => {
  if (props.saving || !canSubmit.value) return;
  if (!form.value.name.trim() || !form.value.description.trim()) return;
  emit("save", { ...form.value });
};

const handleClose = () => {
  emit("update:visible", false);
};

const canEditGame = computed(() => canSubmit.value);
</script>

<template>
  <Dialog
    :visible="visible"
    @update:visible="emit('update:visible', $event)"
    :header="isEditing ? 'Edit Documentation' : 'Add Documentation'"
    modal
    :style="{ width: '90%', maxWidth: '700px' }"
  >
    <form @submit.prevent="handleSubmit" class="flex flex-col">
      <div class="flex flex-col gap-4">
        <div class="flex flex-col gap-2">
          <label for="doc-command-name" class="font-semibold text-[var(--text-primary)]"
            >Command Name</label
          >
          <InputText id="doc-command-name" v-model="form.name" placeholder="e.g., build" required />
        </div>

        <div class="flex flex-col gap-2">
          <label for="doc-description" class="font-semibold text-[var(--text-primary)]"
            >Description</label
          >
          <Textarea
            id="doc-description"
            v-model="form.description"
            placeholder="Brief description of what this command does"
            rows="3"
            required
          />
        </div>

        <div class="flex flex-col gap-2">
          <label for="doc-game" class="font-semibold text-[var(--text-primary)]">Game</label>
          <Alert v-if="!authorizedGameOptions.length" severity="warn">
            You do not have permission to manage documentation for any game.
          </Alert>
          <Select
            v-else
            inputId="doc-game"
            v-model="form.game"
            :options="authorizedGameOptions"
            optionLabel="label"
            optionValue="value"
            :disabled="isEditing && !canEditGame"
          />
        </div>

        <Separator />

        <div class="flex flex-col gap-2">
          <span id="doc-parameters-label" class="font-semibold text-[var(--text-primary)]"
            >Parameters</span
          >
          <div
            class="flex gap-2 items-start flex-wrap p-3 bg-[var(--bg-surface-raised)] rounded-md border border-[var(--border-primary)]"
          >
            <div class="flex flex-col gap-2 flex-1 min-w-0">
              <div class="flex gap-2 items-center flex-wrap w-full">
                <InputText
                  id="doc-parameter-name"
                  v-model="newParam.name"
                  placeholder="Parameter name"
                  aria-label="Parameter name"
                  class="flex-1 min-w-0"
                />
                <Select
                  inputId="doc-parameter-type"
                  v-model="newParam.type"
                  :options="paramTypeOptions"
                  optionLabel="label"
                  optionValue="value"
                  aria-label="Parameter type"
                />
                <div class="flex items-center gap-2 px-2">
                  <Checkbox v-model="newParam.required" binary inputId="param-required" />
                  <label for="param-required" class="text-sm text-[var(--text-secondary)]"
                    >Required</label
                  >
                </div>
              </div>
              <InputText
                id="doc-parameter-description"
                v-model="newParam.description"
                placeholder="Description"
                aria-label="Parameter description"
                class="w-full"
              />
            </div>
            <Button
              type="button"
              icon="plus"
              size="small"
              @click="addParameter"
              :disabled="!newParam.name.trim()"
              class="shrink-0"
              aria-label="Add parameter"
            />
          </div>
          <div v-if="form.parameters.length" class="flex flex-col gap-2 mt-2">
            <div
              v-for="(param, index) in form.parameters"
              :key="index"
              class="flex items-center gap-2 px-3 py-2 bg-[var(--bg-surface-raised)] rounded-md border border-[var(--border-primary)]"
            >
              <span class="font-semibold font-mono text-[var(--text-primary)]">{{
                param.name
              }}</span>
              <span
                class="text-xs px-1.5 py-0.5 bg-[var(--accent-soft)] text-[var(--accent)] rounded font-mono"
                >{{ param.type }}</span
              >
              <span
                v-if="param.required"
                class="text-[0.65rem] px-1.5 py-0.5 bg-[var(--warn-soft)] text-[var(--warn)] rounded uppercase font-semibold"
                >Required</span
              >
              <span v-if="param.description" class="flex-1 text-[var(--text-muted)] text-sm">{{
                param.description
              }}</span>
              <Button
                type="button"
                icon="times"
                severity="danger"
                text
                size="small"
                @click="removeParameter(index)"
                :aria-label="`Remove parameter ${param.name}`"
              />
            </div>
          </div>
        </div>

        <Separator />

        <div class="flex flex-col gap-2">
          <label for="doc-example" class="font-semibold text-[var(--text-primary)]">Examples</label>
          <div class="flex gap-2 items-center">
            <InputText
              id="doc-example"
              v-model="newExample"
              placeholder="Example command usage"
              class="flex-1"
              @keyup.enter="addExample"
            />
            <Button
              type="button"
              icon="plus"
              size="small"
              @click="addExample"
              :disabled="!newExample.trim()"
              aria-label="Add example"
            />
          </div>
          <div v-if="form.examples.length" class="flex flex-col gap-2 mt-2">
            <div
              v-for="(example, index) in form.examples"
              :key="index"
              class="flex items-center gap-2 px-3 py-2 bg-[var(--bg-surface-raised)] rounded-md border border-[var(--border-primary)]"
            >
              <code class="flex-1 font-mono text-sm text-[var(--accent)]">{{ example }}</code>
              <Button
                type="button"
                icon="times"
                severity="danger"
                text
                size="small"
                @click="removeExample(index)"
                :aria-label="`Remove example ${index + 1}`"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="flex justify-end gap-2 mt-6">
        <Button
          type="button"
          label="Cancel"
          severity="secondary"
          :disabled="saving"
          @click="handleClose"
        />
        <Button
          type="submit"
          :label="saving ? 'Saving…' : isEditing ? 'Update' : 'Create'"
          :loading="saving"
          :disabled="saving || !canSubmit || !form.name.trim() || !form.description.trim()"
        />
      </div>
    </form>
  </Dialog>
</template>
