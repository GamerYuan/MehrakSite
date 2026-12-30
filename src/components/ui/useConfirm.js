import { shallowRef } from "vue";

export const confirmation = shallowRef();

export function useConfirm() {
  return {
    require(options) {
      confirmation.value?.reject?.();
      confirmation.value = options;
    },
  };
}
