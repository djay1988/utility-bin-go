<script lang="ts">
  import { Clipboard, FileUp, RotateCcw, Trash2 } from "@lucide/svelte";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  import { delimitedToJSON } from "$lib/tools/converters/convert";
  import { notify } from "$lib/notifications.svelte";
  import { platform } from "$lib/platform";

  let { onNavigate }: { onNavigate: (id: "converters") => void } = $props();
  const sample = "Name,Age,Country\nJohn,25,USA\nAlice,30,Canada\nBob,35,UK";
  let source = $state("");
  let output = $state("");
  let lowercaseKeys = $state(false);
  let error = $state("");
  let fileInput: HTMLInputElement;

  function convert() {
    try { output = delimitedToJSON(source, ",", lowercaseKeys); error = ""; }
    catch (caught) { output = ""; error = caught instanceof Error ? caught.message : "Could not convert this input."; }
  }
  function updateSource(value: string) { source = value; convert(); }
  async function copyOutput() {
    if (!output) return;
    try { await platform.copyText(output); notify("JSON copied to clipboard."); }
    catch { notify("Could not copy JSON to the clipboard.", "error"); }
  }
  async function loadFile(file?: File) {
    if (!file) return;
    updateSource(await file.text());
    notify(`Loaded ${file.name}.`);
  }
  function dropFile(event: DragEvent) { event.preventDefault(); void loadFile(event.dataTransfer?.files[0]); }
  function clear() { source = ""; output = ""; error = ""; notify("CSV input cleared.", "info"); }
</script>

<ToolPage title="CSV to JSON" category="Converters" description="Turn comma-separated data into structured JSON. Paste, upload, or drop a file." backLabel="All converters" onBack={() => onNavigate("converters")}>
  <div class="converter-card">
    <section class="pane">
      <div class="pane-heading">
        <label for="csv-source">CSV</label>
        <div class="actions">
          <button class="btn btn-small" onclick={() => updateSource(sample)}><RotateCcw size={14} />Sample</button>
          <button class="btn btn-small" onclick={() => fileInput.click()}><FileUp size={14} />Upload CSV</button>
          <input bind:this={fileInput} class="visually-hidden" type="file" accept=".csv,.txt,text/csv,text/plain" onchange={(event) => loadFile(event.currentTarget.files?.[0])} />
        </div>
      </div>
      <div class="editor-wrap" role="region" aria-label="Drop CSV file or paste data" ondragover={(event) => event.preventDefault()} ondrop={dropFile}>
        <textarea id="csv-source" class="editor" value={source} oninput={(event) => updateSource(event.currentTarget.value)} placeholder="Paste or drag and drop a CSV file" spellcheck="false"></textarea>
        {#if source.length === 0}<span class="drop-hint">Drop a file here or paste text</span>{/if}
      </div>
    </section>

    <section class="pane output-pane">
      <div class="pane-heading">
        <label for="json-output">JSON</label>
        <div class="output-heading-actions">
          <label class="check-label"><input type="checkbox" bind:checked={lowercaseKeys} onchange={convert} />lowercase keys</label>
          <button class="btn btn-small" onclick={copyOutput} disabled={!output}><Clipboard size={12} />Copy JSON</button>
        </div>
      </div>
      <textarea id="json-output" class="editor output-editor" value={output} readonly placeholder="Converted JSON will appear here" spellcheck="false"></textarea>
    </section>

    {#if error}<p class="feedback error" role="alert">{error}</p>{/if}
    <div class="footer-actions">
      <button class="btn btn-small clear-button" onclick={clear} disabled={!source && !output}><Trash2 size={14} />Clear</button>
    </div>
  </div>
</ToolPage>
