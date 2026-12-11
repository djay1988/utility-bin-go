<script lang="ts">
  import CryptoToolWorkspace from "../components/CryptoToolWorkspace.svelte";
  let { onBack }: { onBack: () => void } = $props();
</script>
<CryptoToolWorkspace operation="base64-decode" {onBack} />
