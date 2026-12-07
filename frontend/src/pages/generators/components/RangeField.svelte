<script lang="ts">
  import { Minus, Plus } from "@lucide/svelte";

  let {
    label,
    help,
    min,
    max,
    value = $bindable(24),
  }: {
    label: string;
    help: string;
    min: number;
    max: number;
    value?: number;
  } = $props();

  function adjust(amount: number) {
    value = Math.min(max, Math.max(min, Number(value) + amount));
  }
</script>

<div class="generator-field">
  <div class="generator-range-heading">
    <label class="generator-label" for={`range-${label}`}>{label}</label>
    <output class="generator-range-value" for={`range-${label}`}>{value}</output>
  </div>
  <div class="generator-range">
    <button type="button" aria-label={`Decrease ${label}`} title={`Decrease ${label}`} disabled={value <= min} onclick={() => adjust(-1)}>
      <Minus size={14} />
    </button>
    <input id={`range-${label}`} type="range" {min} {max} bind:value aria-label={label} />
    <button type="button" aria-label={`Increase ${label}`} title={`Increase ${label}`} disabled={value >= max} onclick={() => adjust(1)}>
      <Plus size={14} />
    </button>
  </div>
  <small class="generator-help">{help}</small>
</div>

<style>
  .generator-range-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  .generator-range-value {
    color: var(--muted-foreground);
    font: 11px ui-monospace, monospace;
  }

  .generator-range {
    display: grid;
    grid-template-columns: 34px minmax(0, 1fr) 34px;
    align-items: center;
    gap: 8px;
  }

  .generator-range input[type="range"] {
    width: 100%;
    accent-color: var(--primary);
  }

  .generator-range button {
    display: grid;
    width: 34px;
    height: 35px;
    place-items: center;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: var(--background);
    color: var(--muted-foreground);
    cursor: pointer;
  }

  .generator-range button:hover:not(:disabled) {
    border-color: var(--primary);
    color: var(--primary);
  }

  .generator-range button:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
</style>


