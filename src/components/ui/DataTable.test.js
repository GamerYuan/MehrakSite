import { createApp, h, nextTick, ref } from "vue";
import DataTable from "./DataTable.vue";

describe("DataTable", () => {
  it("sorts across pages and selects filtered records by key", async () => {
    const host = document.createElement("div");
    const rows = ref([{ code: "B" }, { code: "A" }, { code: "C" }]);
    const selection = ref([]);
    const app = createApp({
      render: () =>
        h(
          DataTable,
          {
            value: rows.value,
            dataKey: "code",
            columns: [{ key: "selection" }, { key: "code", header: "Code", sortable: true }],
            rows: 2,
            selection: selection.value,
            "onUpdate:selection": (value) => {
              selection.value = value;
            },
          },
          { code: ({ data }) => h("strong", data.code) },
        ),
    });
    document.body.append(host);
    app.mount(host);
    try {
      host.querySelector("th button").click();
      await nextTick();
      expect(host.querySelector("strong").textContent).toBe("A");
      host.querySelector("tbody input").click();
      await nextTick();
      expect(selection.value).toEqual([{ code: "A" }]);
      expect(host.querySelector("thead input").indeterminate).toBe(true);
      host.querySelector('[aria-label="Next page"]').click();
      await nextTick();
      expect(host.querySelector("strong").textContent).toBe("C");
      rows.value = [{ code: "A" }, { code: "C" }];
      await nextTick();
      expect(host.querySelector("tbody input").checked).toBe(true);
      host.querySelector("thead input").click();
      expect(selection.value).toEqual(rows.value);
    } finally {
      app.unmount();
      host.remove();
    }
  });
});
