<script setup>
import Button from "@/components/ui/Button.vue";
import Card from "@/components/ui/Card.vue";
import DataTable from "@/components/ui/DataTable.vue";
import InputText from "@/components/ui/InputText.vue";
import { useGameViewInject } from "../../composables/game/injectKey";
import AdminCollectionState from "../ui/AdminCollectionState.vue";
import StatusPill from "../ui/StatusPill.vue";

const gv = useGameViewInject();
</script>

<template>
  <Card class="game-card">
    <template #title>
      <div class="management-heading">
        <div>
          <span class="surface-kicker">Code management</span>
          <span>Codes</span>
        </div>
        <StatusPill>{{ gv.filteredCodes.length }} active</StatusPill>
      </div>
    </template>
    <template #content>
      <div class="management-stack">
        <div class="action-strip">
          <label for="new-codes" class="sr-only">New codes</label>
          <InputText
            id="new-codes"
            v-model="gv.newCodesInput"
            placeholder="New codes (comma-separated)"
            fluid
            class="flex-1"
          />
          <Button
            label="Add codes"
            icon="plus"
            @click="gv.confirmAddCodes"
            :loading="gv.codesLoading"
            :disabled="!gv.newCodesInput"
          />
        </div>

        <div class="filter-strip">
          <label for="code-search" class="sr-only">Search codes</label>
          <InputText
            id="code-search"
            v-model="gv.codesSearchQuery"
            placeholder="Search codes"
            fluid
            class="flex-1"
          />
          <Button
            label="Delete selected"
            severity="danger"
            @click="gv.confirmDeleteCodes(gv.selectedCodes.map((c) => c.code))"
            :disabled="!gv.selectedCodes.length"
            :loading="gv.codesLoading"
          />
        </div>

        <AdminCollectionState
          :loading="gv.codesLoading && !gv.filteredCodes.length"
          :empty="!gv.filteredCodes.length && !gv.codesSearchQuery"
          :filtered="!gv.filteredCodes.length && Boolean(gv.codesSearchQuery)"
          loading-label="Loading codes…"
          empty-title="No codes available"
          @retry="gv.fetchCodes"
          @clear="gv.codesSearchQuery = ''"
        >
          <DataTable
            :columns="[
              { key: 'selection', width: '3rem' },
              { key: 'code', header: 'Code', sortable: true },
              { key: 'actions', width: '3rem' },
            ]"
            v-model:selection="gv.selectedCodes"
            :value="gv.filteredCodes"
            dataKey="code"
            :rows="10"
            class="management-table"
          >
            <template #actions="slotProps">
              <Button
                icon="trash"
                severity="danger"
                text
                rounded
                aria-label="Delete code"
                @click="gv.confirmDeleteCodes([slotProps.data.code])"
                :loading="gv.codesLoading"
              />
            </template>
          </DataTable>
        </AdminCollectionState>
      </div>
    </template>
  </Card>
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

.management-stack {
  display: grid;
  gap: 1rem;
}

.action-strip,
.filter-strip {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 0.75rem;
}

.action-strip {
  padding: 0.85rem;
  background: var(--bg-surface-raised);
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
}

.management-table {
  overflow: hidden;
  border: 1px solid var(--border-primary);
  border-radius: var(--radius-lg);
}

@media (max-width: 560px) {
  .action-strip,
  .filter-strip {
    grid-template-columns: 1fr;
  }
}
</style>
