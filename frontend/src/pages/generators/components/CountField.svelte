<script lang="ts">
  let {
    label,
    help,
    min = 1,
    max = 100,
    value = $bindable(1),
  }: {
    label: string;
    help: string;
    min?: number;
    max?: number;
    value?: number;
  } = $props();

  function clamp() {
    value = Math.min(max, Math.max(min, Number(value) || min));
  }
</script>

<label class="generator-field">
  <span class="generator-label">{label}</span>
  <div class="generator-stepper">
    <button type="button" aria-label={"Decrease " + label.toLowerCase()} onclick={() => value = Math.max(min, Number(value) - 1)}>−</button>
    <input type="number" {min} {max} bind:value onblur={clamp} />
    <button type="button" aria-label={"Increase " + label.toLowerCase()} onclick={() => value = Math.min(max, Number(value) + 1)}>+</button>
  </div>
  <small class="generator-help">{help}</small>
</label>
