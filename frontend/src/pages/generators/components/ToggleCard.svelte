<script lang="ts">
  let {
    title,
    description,
    monospace = false,
    checked = $bindable(false),
  }: {
    title: string;
    description: string;
    monospace?: boolean;
    checked?: boolean;
  } = $props();
</script>

<label class:monospace class="generator-toggle">
  <input type="checkbox" bind:checked />
  <span><strong>{title}</strong><small>{description}</small></span>
</label>
