import { toast } from "vue-sonner";

function add({ severity, summary, detail, life }) {
  const notify =
    {
      error: toast.error,
      success: toast.success,
      info: toast.info,
      warn: toast.warning,
    }[severity] ?? toast;
  return notify(summary, { description: detail, duration: life });
}

export function useToast() {
  return { add };
}
