<script setup>
import { useObjectUrl } from "@vueuse/core";
import AppIcon from "@/components/ui/AppIcon.vue";
import Button from "@/components/ui/Button.vue";
import Card from "@/components/ui/Card.vue";
import Checkbox from "@/components/ui/Checkbox.vue";
import Dialog from "@/components/ui/Dialog.vue";
import ImageCompare from "@/components/ui/ImageCompare.vue";
import Alert from "@/components/ui/Alert.vue";
import Popover from "@/components/ui/Popover.vue";
import Select from "@/components/ui/Select.vue";
import Tab from "@/components/ui/Tab.vue";
import TabList from "@/components/ui/TabList.vue";
import TabPanel from "@/components/ui/TabPanel.vue";
import TabPanels from "@/components/ui/TabPanels.vue";
import Tabs from "@/components/ui/Tabs.vue";
import { onBeforeUnmount, ref } from "vue";
import { useGameViewInject } from "../../composables/game/injectKey";
import { RARITIES, WEAPON_TYPES } from "../../composables/game/useWeaponIcons";
import FileUploadField from "../ui/FileUploadField.vue";
import AdminCollectionState from "../ui/AdminCollectionState.vue";

const gv = useGameViewInject();

// Filter popover
const filterMenu = ref(null);
const toggleFilter = (event) => filterMenu.value?.toggle(event);

// Compare dialog state
const showCompare = ref(false);

// Upload modal state
const showUploadModal = ref(false);
const uploadTab = ref("0");
const selectedFile = ref(null);
const filePreviewUrl = useObjectUrl(selectedFile);
const directFile = ref(null);
const directPreviewUrl = useObjectUrl(directFile);
const processing = ref(false);
const uploading = ref(false);
const processFileInput = ref(null);
const directFileInput = ref(null);

// Processed preview stays on the card after the source dialog closes.
const tempProcessedUrl = ref(null);
const tempProcessedFile = ref(null);

const weaponTypeLabel = (id) => {
  const digit2 = Math.floor(id / 1000) % 10;
  const type = WEAPON_TYPES.find((t) => t.value === digit2);
  return type?.label || "Unknown";
};

const weaponRarity = (id) => Math.floor(id / 100) % 10;

const formatWeaponOption = (w) => `${w.id} (${weaponTypeLabel(w.id)}, ${weaponRarity(w.id)} star)`;

const handleProcess = async () => {
  const weaponId = gv.selectedWeaponId;
  const source = selectedFile.value;
  if (!source || !weaponId) return;
  processing.value = true;
  try {
    const file = await gv.processWeaponImage(weaponId, source);
    if (!file || weaponId !== gv.selectedWeaponId || source !== selectedFile.value) return;

    if (tempProcessedUrl.value) URL.revokeObjectURL(tempProcessedUrl.value);
    tempProcessedUrl.value = URL.createObjectURL(file);
    tempProcessedFile.value = file;
    showUploadModal.value = false;
  } finally {
    processing.value = false;
  }
};

const handleTempUpload = async () => {
  if (!gv.selectedWeaponId || !tempProcessedFile.value) return;
  uploading.value = true;
  const ok = await gv.confirmUploadWeaponIcon(
    `weapon_ascended_${gv.selectedWeaponId}.png`,
    tempProcessedFile.value,
  );
  uploading.value = false;
  if (ok) clearTempProcessed();
};

const clearTempProcessed = () => {
  if (tempProcessedUrl.value) URL.revokeObjectURL(tempProcessedUrl.value);
  tempProcessedUrl.value = null;
  tempProcessedFile.value = null;
};

const handleUpload = async (file) => {
  if (!gv.selectedWeaponId || !file) return;
  uploading.value = true;
  const ok = await gv.confirmUploadWeaponIcon(`weapon_ascended_${gv.selectedWeaponId}.png`, file);
  uploading.value = false;
  if (ok) showUploadModal.value = false;
};

const closeUploadModal = () => {
  showUploadModal.value = false;
  selectedFile.value = null;
  directFile.value = null;
  processing.value = false;
  uploading.value = false;
  uploadTab.value = "0";
  processFileInput.value?.clear();
  directFileInput.value?.clear();
};

// Clear temp when weapon selection changes
const onWeaponChange = () => {
  clearTempProcessed();
};

onBeforeUnmount(() => {
  if (tempProcessedUrl.value) URL.revokeObjectURL(tempProcessedUrl.value);
});
</script>

<template>
  <Card class="game-card">
    <template #title>
      <div class="management-heading">
        <div>
          <span class="surface-kicker">Icon management</span>
          <span>Weapon icons</span>
        </div>
        <span class="record-count">{{ gv.filteredWeapons.length }} weapons</span>
      </div>
    </template>
    <template #content>
      <AdminCollectionState
        :loading="gv.weaponsLoading && !gv.filteredWeapons.length"
        :empty="!gv.filteredWeapons.length"
        loading-label="Loading weapon icons…"
        empty-title="No weapon icons available"
        @retry="gv.fetchWeapons"
      >
        <div class="flex flex-col gap-4">
          <!-- Selector row -->
          <div class="flex gap-2">
            <Select
              v-model="gv.selectedWeaponId"
              :options="gv.filteredWeapons"
              :optionLabel="formatWeaponOption"
              optionValue="id"
              :focusOnHover="false"
              placeholder="Select a weapon"
              filter
              fluid
              @update:model-value="onWeaponChange"
            />
            <Button
              icon="sliders-h"
              severity="secondary"
              outlined
              @click="toggleFilter"
              aria-label="Filters"
            />
          </div>

          <!-- Image display -->
          <div v-if="gv.selectedWeaponId" class="flex flex-col items-center gap-4">
            <div class="icon-stage">
              <!-- Base icon -->
              <div class="flex flex-col items-center gap-2">
                <img
                  v-if="gv.hasBase"
                  :src="gv.baseImageUrl"
                  class="rounded border object-contain"
                  width="200"
                  height="200"
                  alt="Base weapon icon"
                />
                <div
                  v-else
                  class="w-[200px] h-[200px] rounded border flex items-center justify-center text-(--text-secondary) text-sm"
                >
                  No base icon
                </div>
                <span class="text-sm text-(--text-secondary)">Base</span>
              </div>

              <!-- Ascended icon -->
              <div class="flex flex-col items-center gap-2">
                <img
                  v-if="tempProcessedUrl || gv.hasAscended"
                  :src="tempProcessedUrl || gv.ascendedImageUrl"
                  class="rounded border object-contain"
                  :class="tempProcessedUrl && 'ring-2 ring-(--warn)'"
                  width="200"
                  height="200"
                  alt="Ascended weapon icon"
                />
                <div
                  v-else
                  class="w-[200px] h-[200px] rounded border flex items-center justify-center"
                >
                  <Button
                    label="Upload Source"
                    severity="info"
                    size="small"
                    @click="showUploadModal = true"
                  />
                </div>
                <span class="text-sm text-(--text-secondary)">
                  Ascended{{ tempProcessedUrl ? " (preview)" : "" }}
                </span>
              </div>
            </div>

            <!-- Action buttons -->
            <div class="flex gap-2">
              <Button
                v-if="gv.hasBase && (gv.hasAscended || tempProcessedUrl)"
                label="Compare"
                severity="secondary"
                icon="arrows-h"
                @click="showCompare = true"
              />
              <Button
                v-if="tempProcessedFile"
                label="Upload"
                icon="upload"
                :loading="uploading"
                :disabled="uploading"
                @click="handleTempUpload"
              />
            </div>
          </div>
        </div>
      </AdminCollectionState>
    </template>
  </Card>

  <!-- Filter Popover -->
  <Popover ref="filterMenu">
    <div class="flex flex-col gap-4 p-2 min-w-[14rem]">
      <div class="flex flex-col gap-2">
        <span class="text-sm font-medium">Weapon Type</span>
        <div v-for="wt in WEAPON_TYPES" :key="wt.value" class="flex items-center gap-2">
          <Checkbox v-model="gv.selectedTypes" :inputId="`wt-${wt.value}`" :value="wt.value" />
          <label :for="`wt-${wt.value}`" class="text-sm">{{ wt.label }}</label>
        </div>
      </div>
      <div class="flex flex-col gap-2">
        <span class="text-sm font-medium">Rarity</span>
        <div v-for="r in RARITIES" :key="r" class="flex items-center gap-2">
          <Checkbox v-model="gv.selectedRarities" :inputId="`r-${r}`" :value="r" />
          <label :for="`r-${r}`" class="text-sm">{{ r }} star</label>
        </div>
      </div>
      <div class="flex items-center gap-2 border-t pt-2">
        <Checkbox v-model="gv.showOnlyMissingAscended" inputId="missing-ascended" binary />
        <label for="missing-ascended" class="text-sm">Missing ascended only</label>
      </div>
    </div>
  </Popover>

  <!-- Compare Dialog -->
  <Dialog
    v-model:visible="showCompare"
    modal
    header="Compare Icons"
    :style="{ width: 'min(28rem, calc(100vw - 2rem))' }"
  >
    <div class="flex justify-center">
      <ImageCompare
        class="weapon-icon-compare w-[200px] h-[200px]"
        aria-label="Reveal the base or ascended weapon icon"
      >
        <template #left>
          <img :src="gv.baseImageUrl" alt="Base" />
        </template>
        <template #right>
          <img :src="tempProcessedUrl || gv.ascendedImageUrl" alt="Ascended" />
        </template>
      </ImageCompare>
    </div>
  </Dialog>

  <!-- Upload Modal -->
  <Dialog
    v-model:visible="showUploadModal"
    modal
    header="Upload Weapon Icon"
    :style="{ width: 'min(32rem, calc(100vw - 2rem))' }"
    @after-hide="closeUploadModal"
  >
    <div class="relative">
      <div
        v-if="processing || uploading"
        class="absolute inset-0 z-10 flex items-center justify-center rounded-(--radius-lg) bg-(--bg-overlay)"
      >
        <AppIcon
          name="spinner"
          class="animate-spin text-2xl text-(--text-primary)"
          aria-hidden="true"
        />
      </div>

      <Tabs v-model:value="uploadTab">
        <TabList>
          <Tab value="0">Process via Pipeline</Tab>
          <Tab value="1">Upload Processed</Tab>
        </TabList>
        <TabPanels>
          <!-- Tab 1: Process via Pipeline -->
          <TabPanel value="0">
            <div class="flex flex-col gap-4">
              <Alert severity="info">
                <div class="text-sm">
                  Upload an unprocessed ascended image. The pipeline will align and crop it to
                  200x200 using the base icon as reference.
                </div>
              </Alert>

              <FileUploadField
                ref="processFileInput"
                input-id="weapon-file-process"
                label="Source image"
                accept="image/png"
                :disabled="processing"
                :status="processing ? 'Processing image...' : ''"
                @select="selectedFile = $event"
              />

              <!-- Large preview -->
              <div
                v-if="filePreviewUrl"
                class="flex justify-center overflow-hidden rounded-(--radius-lg) border border-(--border-primary) bg-(--bg-surface-sunken)"
              >
                <img :src="filePreviewUrl" alt="Preview" class="max-h-64" />
              </div>

              <div class="flex justify-end gap-2 mt-2">
                <Button
                  type="button"
                  label="Cancel"
                  severity="secondary"
                  :disabled="processing"
                  @click="showUploadModal = false"
                />
                <Button
                  label="Process"
                  :disabled="!selectedFile || processing"
                  :loading="processing"
                  @click="handleProcess"
                />
              </div>
            </div>
          </TabPanel>

          <!-- Tab 2: Upload Processed -->
          <TabPanel value="1">
            <div class="flex flex-col gap-4">
              <Alert severity="info">
                <div class="text-sm">
                  Upload an already-processed 200x200 PNG ascended icon directly.
                </div>
              </Alert>

              <FileUploadField
                ref="directFileInput"
                input-id="weapon-file-direct"
                label="Processed image"
                accept="image/png"
                :disabled="uploading"
                :status="uploading ? 'Uploading image...' : ''"
                @select="directFile = $event"
              />

              <!-- Large preview -->
              <div
                v-if="directPreviewUrl"
                class="flex justify-center overflow-hidden rounded-(--radius-lg) border border-(--border-primary) bg-(--bg-surface-sunken)"
              >
                <img :src="directPreviewUrl" alt="Preview" class="max-h-64" />
              </div>

              <div class="flex justify-end gap-2 mt-2">
                <Button
                  type="button"
                  label="Cancel"
                  severity="secondary"
                  :disabled="uploading"
                  @click="showUploadModal = false"
                />
                <Button
                  label="Upload"
                  :disabled="!directFile || uploading"
                  :loading="uploading"
                  @click="handleUpload(directFile)"
                />
              </div>
            </div>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </div>
  </Dialog>
</template>

<style scoped>
.management-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.management-heading > div > span:last-child {
  display: block;
  font-size: var(--text-xl);
}

.record-count {
  padding: 0.25rem 0.55rem;
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-pill);
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
}

.icon-stage {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  overflow-x: auto;
  background: var(--bg-surface-raised);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
}
</style>
