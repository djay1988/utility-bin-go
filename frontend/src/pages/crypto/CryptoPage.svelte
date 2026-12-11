<script lang="ts">
  import { Binary, Fingerprint, KeyRound, Link2 } from "@lucide/svelte";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";

  type CryptoToolId =
    | "crypto/base64-encode"
    | "crypto/base64-decode"
    | "crypto/hash"
    | "crypto/hmac"
    | "crypto/url-encode"
    | "crypto/hex"
    | "crypto/jwt"
    | "crypto/aes-gcm";
  const groups = [
    {
      title: "Base64",
      description: "Encode and decode Base64 text.",
      icon: Binary,
      tools: [
        { id: "crypto/base64-encode", title: "Base64 Encode", hint: "Text to Base64" },
        { id: "crypto/base64-decode", title: "Base64 Decode", hint: "Base64 to text" },
      ],
    },
    {
      title: "Hashing",
      description: "Create message digests and keyed hashes.",
      icon: Fingerprint,
      tools: [
        { id: "crypto/hash", title: "Hash", hint: "SHA-256, SHA-512, and more" },
        { id: "crypto/hmac", title: "HMAC", hint: "Keyed message digest" },
      ],
    },
    {
      title: "Encoding",
      description: "Convert text between common formats.",
      icon: Link2,
      tools: [
        { id: "crypto/url-encode", title: "URL Encode / Decode", hint: "Escape or unescape URL text" },
        { id: "crypto/hex", title: "Hex Encode / Decode", hint: "Text and hexadecimal" },
      ],
    },
    {
      title: "Crypto",
      description: "Inspect tokens and prepare encryption workflows.",
      icon: KeyRound,
      tools: [
        { id: "crypto/jwt", title: "JWT Inspector", hint: "Inspect token claims" },
        { id: "crypto/aes-gcm", title: "AES-GCM", hint: "Encryption workspace" },
      ],
    },
  ] as const;
  let { onNavigate }: { onNavigate: (id: CryptoToolId) => void } = $props();
</script>

<ToolPage title="Base64 & Crypto" category="Data & Text" description="Choose a focused tool. Each operation has its own workspace and controls.">
  <div class="category-grid">
    {#each groups as group}
      {@const Icon = group.icon}
      <section class="category-card">
        <div class="category-heading"><span class="category-icon"><Icon size={16} /></span><div><h3>{group.title}</h3><p>{group.description}</p></div></div>
        <div class="tool-grid">
          {#each group.tools as tool}
            <button class="tool-tile" onclick={() => onNavigate(tool.id)}><strong>{tool.title}</strong><span>{tool.hint}</span></button>
          {/each}
        </div>
      </section>
    {/each}
  </div>
</ToolPage>

<style>
  .category-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:12px}.category-card{padding:13px;border:1px solid var(--border);border-radius:var(--radius);background:var(--card)}.category-heading{display:flex;align-items:center;gap:9px;margin-bottom:10px}.category-icon{display:grid;width:30px;height:30px;flex:0 0 auto;place-items:center;border:1px solid color-mix(in oklch,var(--primary) 24%,var(--border));border-radius:8px;background:color-mix(in oklch,var(--primary) 8%,var(--background));color:var(--primary)}.category-heading h3{margin:0;font-size:12px;font-weight:650}.category-heading p{margin:2px 0 0;color:var(--muted-foreground);font-size:9px}.tool-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:7px}.tool-tile{display:flex;min-height:54px;flex-direction:column;align-items:flex-start;justify-content:center;gap:3px;padding:8px 10px;border:1px solid var(--border);border-radius:7px;background:var(--background);color:var(--foreground);text-align:left;cursor:pointer;transition:border-color .15s,background .15s}.tool-tile:hover{border-color:color-mix(in oklch,var(--primary) 50%,var(--border));background:color-mix(in oklch,var(--primary) 4%,var(--background))}.tool-tile strong{font-size:10px;font-weight:650}.tool-tile span{color:var(--muted-foreground);font-size:9px}
</style>
