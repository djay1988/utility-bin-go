<script lang="ts">
  let { value = 0, max = 100, class: className = "" }: { value?: number; max?: number; class?: string } = $props();
  const percent = $derived(Math.min(100, Math.max(0, (value / max) * 100)));
</script>
<div class="h-2 w-full overflow-hidden rounded-full bg-secondary {className}" role="progressbar" aria-valuemin="0" aria-valuemax={max} aria-valuenow={value}><div class="h-full bg-primary transition-all" style="width: {percent}%"></div></div>
