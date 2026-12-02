<script lang="ts">
  type Option = { value: string; label: string };
  let {
    label,
    help,
    options,
    value = $bindable(""),
  }: {
    label: string;
    help: string;
    options: Option[];
    value?: string;
  } = $props();
</script>

<label class="generator-field">
  <span class="generator-label">{label}</span>
  <select class="generator-select" bind:value>
    {#each options as option}
      <option value={option.value}>{option.label}</option>
    {/each}
  </select>
  <small class="generator-help">{help}</small>
</label>
