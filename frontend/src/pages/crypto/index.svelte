<script lang="ts">
  import { Binary, Fingerprint, KeyRound, Link2 } from "@lucide/svelte";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  import { cryptoTools, type CryptoToolRouteId } from "$lib/tools/registry";

  const groups = [
    { title: "Base64", description: "Encode and decode Base64 text.", icon: Binary },
    { title: "Hashing", description: "Create message digests and keyed hashes.", icon: Fingerprint },
    { title: "Encoding", description: "Convert text between common formats.", icon: Link2 },
    { title: "Crypto", description: "Inspect tokens and prepare encryption workflows.", icon: KeyRound },
  ];
  let { onNavigate }: { onNavigate: (id: CryptoToolRouteId) => void } = $props();
</script>

<ToolPage title="Base64 & Crypto" category="Data & Text" description="Choose a focused tool. Each operation has its own workspace and controls.">
  <div class="category-grid">
    {#each groups as group}
      {@const Icon = group.icon}
      <section class="category-card">
        <div class="category-heading"><span class="category-icon"><Icon size={16} /></span><div><h3>{group.title}</h3><p>{group.description}</p></div></div>
        <div class="tool-grid">
          {#each cryptoTools.filter((tool) => tool.category === group.title) as tool}
            <button class="tool-tile" onclick={() => onNavigate(tool.id as CryptoToolRouteId)}><strong>{tool.title}</strong><span>{tool.hint}</span></button>
          {/each}
        </div>
      </section>
    {/each}
  </div>
</ToolPage>

<style>
  .category-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:12px}.category-card{padding:13px;border:1px solid var(--border);border-radius:var(--radius);background:var(--card)}.category-heading{display:flex;align-items:center;gap:9px;margin-bottom:10px}.category-icon{display:grid;width:30px;height:30px;flex:0 0 auto;place-items:center;border:1px solid color-mix(in oklch,var(--primary) 24%,var(--border));border-radius:8px;background:color-mix(in oklch,var(--primary) 8%,var(--background));color:var(--primary)}.category-heading h3{margin:0;font-size:12px;font-weight:650}.category-heading p{margin:2px 0 0;color:var(--muted-foreground);font-size:9px}.tool-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:7px}.tool-tile{display:flex;min-height:54px;flex-direction:column;align-items:flex-start;justify-content:center;gap:3px;padding:8px 10px;border:1px solid var(--border);border-radius:7px;background:var(--background);color:var(--foreground);text-align:left;cursor:pointer;transition:border-color .15s,background .15s}.tool-tile:hover{border-color:color-mix(in oklch,var(--primary) 50%,var(--border));background:color-mix(in oklch,var(--primary) 4%,var(--background))}.tool-tile strong{font-size:10px;font-weight:650}.tool-tile span{color:var(--muted-foreground);font-size:9px}
</style>
