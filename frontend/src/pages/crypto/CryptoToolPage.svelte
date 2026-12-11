<script lang="ts">
  import { Clipboard, LockKeyhole, RotateCcw, WandSparkles } from "@lucide/svelte";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  import { notify } from "$lib/notifications.svelte";
  import { platform } from "$lib/platform";

  type ToolId = "base64-encode" | "base64-decode" | "hash" | "hmac" | "url-encode" | "hex" | "jwt" | "aes-gcm";
  const definitions: Record<ToolId, { title: string; category: string; description: string; operation: string; optionLabel?: string; options?: string[]; secretLabel?: string; inputHint?: string }> = {
    "base64-encode": { title: "Base64 Encode", category: "Base64", description: "Encode plain text as Base64.", operation: "base64-encode", inputHint: "Text to encode" },
    "base64-decode": { title: "Base64 Decode", category: "Base64", description: "Decode Base64 into readable text.", operation: "base64-decode", inputHint: "Base64 text to decode" },
    hash: { title: "Hash Generator", category: "Hashing", description: "Generate a one-way digest from text.", operation: "hash", optionLabel: "Algorithm", options: ["SHA-256", "SHA-512", "SHA-1", "MD5"] },
    hmac: { title: "HMAC Generator", category: "Hashing", description: "Create a keyed message authentication code.", operation: "hmac", optionLabel: "Algorithm", options: ["SHA-256", "SHA-512"], secretLabel: "Secret key" },
    "url-encode": { title: "URL Encode / Decode", category: "Encoding", description: "Escape or unescape text for use in a URL.", operation: "url-encode", optionLabel: "Action", options: ["Encode", "Decode"] },
    hex: { title: "Hex Encode / Decode", category: "Encoding", description: "Convert between text and hexadecimal values.", operation: "hex", optionLabel: "Action", options: ["Encode", "Decode"] },
    jwt: { title: "JWT Inspector", category: "Crypto", description: "Inspect the header and payload of a JWT.", operation: "jwt-decode", inputHint: "Paste a JWT token" },
    "aes-gcm": { title: "AES-GCM Workspace", category: "Crypto", description: "Configure an authenticated encryption operation.", operation: "aes-gcm", optionLabel: "Action", options: ["Encrypt", "Decrypt"], secretLabel: "Passphrase" },
  };

  let { toolId, onBack }: { toolId: ToolId; onBack: () => void } = $props();
  const tool = $derived(definitions[toolId]);
  let source = $state("");
  let secret = $state("");
  let option = $state("");
  let output = $state("");
  let error = $state("");
  let busy = $state(false);

  $effect(() => {
    option = tool.options?.[0] ?? "";
    source = "";
    secret = "";
    output = "";
    error = "";
  });
  async function run() {
    if (!source.trim()) { output = ""; error = "Enter some input to get started."; return; }
    busy = true;
    error = "";
    try { output = await platform.services.cryptoProcess(tool.operation, source, secret, option); }
    catch (caught) { error = caught instanceof Error ? caught.message : "This operation could not be completed."; }
    finally { busy = false; }
  }
  async function copy() {
    if (!output) return;
    try { await platform.copyText(output); notify("Output copied to clipboard."); }
    catch { notify("Could not copy the output.", "error"); }
  }
  function clear() { source = ""; secret = ""; output = ""; error = ""; }
</script>

<ToolPage title={tool.title} category={tool.category} description={tool.description} backLabel="All Base64 & Crypto tools" onBack={onBack}>
  <section class="workspace">
    <div class="config-heading"><div><p class="kicker">CONFIGURATION</p><h3>Input and options</h3></div><span class="local-tag"><LockKeyhole size={12} /> Local tool</span></div>
    <div class="config-grid">
      <label class="field source-field" for="crypto-source">Input<textarea id="crypto-source" bind:value={source} placeholder={tool.inputHint ?? "Paste or type text here"} spellcheck="false"></textarea></label>
      {#if tool.options}
        <label class="field" for="crypto-option">{tool.optionLabel}<select id="crypto-option" bind:value={option}>{#each tool.options as item}<option value={item}>{item}</option>{/each}</select></label>
      {/if}
      {#if tool.secretLabel}
        <label class="field" for="crypto-secret">{tool.secretLabel}<input id="crypto-secret" type="password" bind:value={secret} placeholder={`Enter ${tool.secretLabel.toLowerCase()}`} autocomplete="off" /></label>
      {/if}
    </div>
    <div class="actions"><button class="run-button" onclick={run} disabled={busy}><WandSparkles size={14} />{busy ? "Working…" : "Run tool"}</button><button class="quiet-button" onclick={clear}><RotateCcw size={13} />Clear</button><span class="placeholder-note">Operation logic is a backend placeholder.</span></div>
    <section class="output-section" aria-label="Output"><div class="output-heading"><div><p class="kicker">RESULT</p><label for="crypto-output">Output</label></div><button class="quiet-button" onclick={copy} disabled={!output}><Clipboard size={13} />Copy</button></div><textarea id="crypto-output" class="output-box" value={output} readonly placeholder="Your result will appear here"></textarea>{#if error}<p class="error-message" role="alert">{error}</p>{/if}</section>
  </section>
</ToolPage>

<style>
  .workspace{padding:15px;border:1px solid var(--border);border-radius:var(--radius);background:var(--card)}.config-heading,.output-heading{display:flex;align-items:center;justify-content:space-between;gap:10px}.kicker{margin:0 0 3px;color:var(--muted-foreground);font-size:9px;font-weight:700;letter-spacing:.1em}.config-heading h3{margin:0;font-size:13px;font-weight:650}.local-tag{display:flex;align-items:center;gap:5px;color:var(--muted-foreground);font-size:10px}.config-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:13px}.field{display:flex;flex-direction:column;gap:5px;color:var(--muted-foreground);font-size:10px}.field input,.field select,.field textarea,.output-box{width:100%;border:1px solid var(--border);border-radius:7px;background:var(--background);color:var(--foreground);font:inherit;font-size:11px;outline:none}.field input,.field select{height:33px;padding:0 9px}.field textarea{min-height:105px;resize:vertical;padding:9px;line-height:1.5}.field input:focus,.field select:focus,.field textarea:focus,.output-box:focus{border-color:var(--primary)}.source-field{grid-column:1/-1}.actions{display:flex;align-items:center;gap:7px;margin-top:10px}.run-button,.quiet-button{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:29px;padding:0 9px;border:1px solid var(--border);border-radius:6px;background:var(--card);color:var(--foreground);font:inherit;font-size:10px;cursor:pointer}.run-button{border-color:var(--primary);background:var(--primary);color:var(--primary-foreground)}button:disabled{opacity:.5;cursor:not-allowed}.placeholder-note{margin-left:auto;color:var(--muted-foreground);font-size:9px}.output-section{margin-top:15px;padding-top:13px;border-top:1px solid var(--border)}.output-heading{align-items:flex-end;margin-bottom:7px}.output-heading label{font-size:11px;font-weight:650}.output-box{min-height:125px;resize:vertical;padding:10px;line-height:1.5}.error-message{margin:6px 0 0;color:var(--destructive);font-size:10px}@media(max-width:600px){.config-grid{grid-template-columns:1fr}.source-field{grid-column:auto}.placeholder-note{display:none}}
</style>
