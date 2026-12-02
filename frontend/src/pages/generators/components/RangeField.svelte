<script lang="ts">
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

  function clamp() {
    value = Math.min(max, Math.max(min, Number(value) || min));
  }
</script>

<label class="generator-field">
  <span class="generator-label">{label}</span>
  <div class="generator-range">
    <input type="range" {min} {max} bind:value aria-label={label} />
    <input class="generator-range-value" type="number" {min} {max} bind:value onblur={clamp} aria-label={label + " value"} />
  </div>
  <small class="generator-help">{help}</small>
</label>
