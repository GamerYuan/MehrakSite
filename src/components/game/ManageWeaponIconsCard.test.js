import { createApp, nextTick, reactive } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ManageWeaponIconsCard from "./ManageWeaponIconsCard.vue";
import { GAME_VIEW_KEY } from "../../composables/game/injectKey";
import { useWeaponIcons } from "../../composables/game/useWeaponIcons";

const apiFetch = vi.hoisted(() => vi.fn());
vi.mock("../../composables/useApi", () => ({ useApi: () => ({ apiFetch }) }));
vi.mock("@/components/ui/useConfirm", () => ({ useConfirm: () => ({}) }));

const flush = async () => {
  await nextTick();
  await nextTick();
  await nextTick();
};

let app = null;
let host = null;

beforeEach(() => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
});

afterEach(() => {
  app?.unmount();
  host?.remove();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const button = (root, label) =>
  [...root.querySelectorAll("button")].find((el) => el.textContent.trim() === label);

const mountCard = (gv) => {
  host = document.createElement("div");
  document.body.append(host);
  app = createApp(ManageWeaponIconsCard);
  app.provide(GAME_VIEW_KEY, gv);
  app.mount(host);
};

const mountSelector = async () => {
  const gv = reactive({
    filteredWeapons: Array.from({ length: 100 }, (_, index) => ({ id: 11_001 + index })),
    selectedWeaponId: null,
    weaponsLoading: false,
    selectedTypes: [],
    selectedRarities: [],
    showOnlyMissingAscended: false,
  });
  mountCard(gv);
  host.querySelector('[role="combobox"]').click();
  await flush();
  return gv;
};

it("previews and offers the processed PNG for upload without fetching a blob URL", async () => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  const png = new globalThis.Blob(["processed image"], { type: "image/png" });
  apiFetch.mockResolvedValueOnce({ ok: true, blob: async () => png });
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ blob: async () => png }));
  const createObjectURL = vi.fn().mockReturnValueOnce("blob:source").mockReturnValue("blob:result");
  vi.stubGlobal(
    "URL",
    class extends URL {
      static createObjectURL = createObjectURL;
      static revokeObjectURL = vi.fn();
    },
  );
  const gv = reactive(useWeaponIcons({ hasWeaponIcons: true }));
  gv.weapons = [{ id: 11_051, hasBase: true, hasAscended: false }];
  gv.selectedWeaponId = 11_051;
  gv.confirmUploadWeaponIcon = vi.fn().mockResolvedValue(true);
  mountCard(gv);

  button(host, "Upload Source").click();
  await flush();
  const input = document.querySelector("#weapon-file-process");
  const source = new globalThis.File(["source"], "source.png", { type: "image/png" });
  Object.defineProperty(input, "files", { value: [source] });
  input.dispatchEvent(new globalThis.Event("change"));
  await flush();
  button(document, "Upload Processed").click();
  await flush();
  const directPanel = document.querySelector("#weapon-file-direct").closest('[role="tabpanel"]');
  expect(directPanel.hidden).toBe(false);
  expect(button(directPanel, "Upload").disabled).toBe(true);
  button(document, "Process via Pipeline").click();
  await flush();
  expect(document.querySelector("#weapon-file-process")).toBe(input);
  expect(input.closest('[role="tabpanel"]').textContent).toContain("source.png");
  button(document, "Process").click();
  await vi.waitFor(() => expect(input.isConnected).toBe(false));

  expect(fetch).not.toHaveBeenCalled();
  expect(button(host, "Compare")).toBeDefined();
  expect(host.querySelector('img[alt="Ascended weapon icon"]').src).toBe("blob:result");
  button(host, "Upload").click();
  await flush();
  const [[key, file]] = gv.confirmUploadWeaponIcon.mock.calls;
  expect(key).toBe("weapon_ascended_11051.png");
  expect(file).toMatchObject({ name: key, type: "image/png", size: png.size });
  expect(createObjectURL).toHaveBeenLastCalledWith(file);
  expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:result");
});

describe("weapon selector navigation", () => {
  it("does not scroll a hovered option into view while browsing the list", async () => {
    const scrollIntoView = vi.fn();
    const original = globalThis.HTMLElement.prototype.scrollIntoView;
    globalThis.HTMLElement.prototype.scrollIntoView = scrollIntoView;
    try {
      await mountSelector();
      scrollIntoView.mockClear();
      const options = document.querySelectorAll('[role="option"]');
      expect(options.length).toBe(100);
      options[50].dispatchEvent(new globalThis.MouseEvent("pointermove", { bubbles: true }));
      await flush();
      expect(scrollIntoView).not.toHaveBeenCalled();
    } finally {
      if (original) globalThis.HTMLElement.prototype.scrollIntoView = original;
      else delete globalThis.HTMLElement.prototype.scrollIntoView;
    }
  });

  it("still selects a weapon with the pointer without hover focus", async () => {
    const gv = await mountSelector();
    const option = document.querySelectorAll('[role="option"]').item(50);
    option.dispatchEvent(new globalThis.MouseEvent("pointermove", { bubbles: true }));
    option.click();
    await flush();
    expect(gv.selectedWeaponId).toBe(11_051);
  });

  it("retains keyboard navigation, filtering, and weapon selection", async () => {
    const gv = await mountSelector();
    const filter = document.querySelector('[role="combobox"]');
    expect(filter).not.toBeNull();
    filter.value = "11051";
    filter.dispatchEvent(new globalThis.Event("input", { bubbles: true }));
    await flush();
    expect(document.querySelectorAll('[role="option"]').length).toBe(1);
    filter.dispatchEvent(
      new globalThis.KeyboardEvent("keydown", {
        code: "ArrowDown",
        key: "ArrowDown",
        bubbles: true,
      }),
    );
    await flush();
    filter.dispatchEvent(
      new globalThis.KeyboardEvent("keydown", {
        code: "Enter",
        key: "Enter",
        bubbles: true,
      }),
    );
    await flush();
    expect(gv.selectedWeaponId).toBe(11_051);
  });
});
