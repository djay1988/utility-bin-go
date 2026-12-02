<script lang="ts">
  import GeneratorTool from "../components/GeneratorTool.svelte";
  let { onBack }: { onBack: () => void } = $props();
</script>
<GeneratorTool mode="password" {onBack} />
