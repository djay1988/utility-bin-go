<script lang="ts">
  import type { HTMLInputAttributes } from "svelte/elements";
  let { value = 0, min = 0, max = 100, step = 1, class: className = "", oninput }: HTMLInputAttributes & { value?: number; min?: number; max?: number; step?: number } = $props();
</script>
<input type="range" bind:value min={min as number} max={max as number} step={step as number} class="h-2 w-full cursor-pointer appearance-none rounded-full bg-secondary accent-primary {className}" {oninput} />
