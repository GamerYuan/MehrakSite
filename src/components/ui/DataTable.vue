<script setup>
import { computed, ref, watch } from "vue";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight } from "lucide-vue-next";
import { cn } from "@/lib/utils";

const props = defineProps({
  columns: {
    type: /** @type {import('vue').PropType<{key: string, header?: string, sortable?: boolean, width?: string}[]>} */ (
      Array
    ),
    required: true,
  },
  value: {
    type: /** @type {import('vue').PropType<Record<string, any>[]>} */ (Array),
    required: true,
  },
  rows: Number,
  rowsPerPageOptions: /** @type {import('vue').PropType<number[]>} */ (Array),
  dataKey: String,
  loading: Boolean,
  size: String,
  sortField: String,
  tableStyle: String,
  selection: { type: Array, default: () => [] },
});
const emit = defineEmits(["update:selection"]);
const selection = computed({
  get: () => props.selection,
  set: (rows) => emit("update:selection", rows),
});
function isChecked(event) {
  return event.target.checked;
}
const selected = computed(() => new Set(selection.value.map((row) => row[props.dataKey])));
const allSelected = computed(
  () =>
    props.value.length > 0 && props.value.every((row) => selected.value.has(row[props.dataKey])),
);
function toggleRow(row, checked) {
  selection.value = checked
    ? [...selection.value, row]
    : selection.value.filter((item) => item[props.dataKey] !== row[props.dataKey]);
}

const sortKey = ref(props.sortField);
const ascending = ref(true);
const page = ref(1);
const pageSize = ref(props.rows);
const pages = computed(() => Math.max(1, Math.ceil(props.value.length / (pageSize.value || 1))));
watch([() => props.value, pageSize], () => {
  page.value = 1;
});

function sort(key) {
  ascending.value = key !== sortKey.value || !ascending.value;
  sortKey.value = key;
  page.value = 1;
}
const visibleRows = computed(() => {
  const key = sortKey.value;
  const rows = key
    ? props.value.toSorted(
        (a, b) => String(a[key]).localeCompare(String(b[key])) * (ascending.value ? 1 : -1),
      )
    : props.value;
  const start = (page.value - 1) * pageSize.value;
  return pageSize.value ? rows.slice(start, start + pageSize.value) : rows;
});
</script>

<template>
  <div data-slot="data-table" :aria-busy="loading">
    <div class="relative w-full overflow-x-auto">
      <table
        :style="tableStyle"
        :class="
          cn(
            'w-full caption-bottom text-left text-sm [&_tr]:border-b [&_tr]:border-border',
            size === 'small' ? '[&_td]:p-2' : '[&_td]:p-3',
          )
        "
      >
        <thead class="bg-muted text-muted-foreground">
          <tr>
            <th
              v-for="column in columns"
              :key="column.key"
              scope="col"
              :style="{ width: column.width }"
              class="h-10 px-3 font-medium whitespace-nowrap"
              :aria-sort="
                sortKey === column.key ? (ascending ? 'ascending' : 'descending') : undefined
              "
            >
              <input
                v-if="column.key === 'selection'"
                type="checkbox"
                aria-label="Select all filtered rows"
                class="size-4 accent-primary"
                :checked="allSelected"
                :disabled="!value.length"
                :indeterminate="!allSelected && value.some((row) => selected.has(row[dataKey]))"
                @change="selection = isChecked($event) ? [...value] : []"
              />
              <button
                v-else-if="column.sortable"
                type="button"
                class="inline-flex items-center gap-2 hover:text-foreground"
                @click="sort(column.key)"
              >
                {{ column.header }}
                <component
                  :is="sortKey !== column.key ? ArrowUpDown : ascending ? ArrowUp : ArrowDown"
                  class="size-4"
                  aria-hidden="true"
                />
              </button>
              <template v-else>{{ column.header }}</template>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading || !visibleRows.length">
            <td :colspan="columns.length" class="text-center text-muted-foreground">
              <span v-if="loading" role="status">Loading…</span>
              <slot v-else name="empty">No results.</slot>
            </td>
          </tr>
          <tr
            v-for="(row, index) in loading ? [] : visibleRows"
            :key="dataKey ? row[dataKey] : index"
            class="hover:bg-muted/50"
          >
            <td v-for="column in columns" :key="column.key">
              <input
                v-if="column.key === 'selection'"
                type="checkbox"
                class="size-4 accent-primary"
                :aria-label="'Select ' + row[dataKey]"
                :checked="selected.has(row[dataKey])"
                @change="toggleRow(row, isChecked($event))"
              />
              <slot v-else :name="column.key" :data="row">{{ row[column.key] }}</slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <nav
      v-if="rows && (pages > 1 || rowsPerPageOptions)"
      aria-label="Table pages"
      class="flex flex-wrap items-center justify-end gap-3 py-3 text-sm"
    >
      <select
        v-if="rowsPerPageOptions"
        v-model.number="pageSize"
        aria-label="Rows per page"
        class="rounded-md border border-border bg-background p-1"
      >
        <option v-for="option in rowsPerPageOptions" :key="option" :value="option">
          {{ option }} rows
        </option>
      </select>
      <button
        type="button"
        class="rounded-md border border-border p-2 hover:bg-muted disabled:opacity-40"
        aria-label="Previous page"
        :disabled="page <= 1"
        @click="page--"
      >
        <ChevronLeft class="size-4" />
      </button>
      <span aria-live="polite">Page {{ page }} of {{ pages }}</span>
      <button
        type="button"
        class="rounded-md border border-border p-2 hover:bg-muted disabled:opacity-40"
        aria-label="Next page"
        :disabled="page >= pages"
        @click="page++"
      >
        <ChevronRight class="size-4" />
      </button>
    </nav>
  </div>
</template>
