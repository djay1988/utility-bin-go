<script lang="ts">
  import type { HTMLButtonAttributes } from "svelte/elements";
  import { cn } from "$lib/utils";
  type Props = Omit<HTMLButtonAttributes, "onchange" | "onclick"> & {
    checked?: boolean;
    onchange?: (checked: boolean) => void;
  };
  let {
    checked = $bindable(false),
    disabled = false,
    class: className = "",
    onchange,
    ...rest
  }: Props = $props();
  function toggle() {
    if (disabled) return;
    checked = !checked;
    onchange?.(checked);
  }
</script>

<button
  {...rest}
  type="button"
  role="switch"
  aria-checked={checked}
  {disabled}
  onclick={toggle}
  class={cn(
    "relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
    checked ? "bg-primary" : "bg-input",
    className,
  )}
>
  <span
    class={cn(
      "pointer-events-none block size-4 rounded-full bg-background shadow transition-transform",
      checked ? "translate-x-4" : "translate-x-0",
    )}
  ></span>
</button>
