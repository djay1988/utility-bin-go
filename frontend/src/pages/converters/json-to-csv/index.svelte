<script lang="ts">
  import { Clipboard, Download, FileUp, RotateCcw, Trash2 } from "@lucide/svelte";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  import { jsonToRecords, recordsToCSV } from "$lib/tools/converters/convert";
  import { notify } from "$lib/notifications.svelte";
  import { platform } from "$lib/platform";

  let { onNavigate }: { onNavigate: (id: "converters") => void } = $props();
  const sample = `[
  { "Name": "John", "Age": 25, "Country": "USA" },
  { "Name": "Alice", "Age": 30, "Country": "Canada" },
  { "Name": "Bob", "Age": 35, "Country": "UK" }
]`;
  let source = $state("");
  let headers = $state<string[]>([]);
  let rows = $state<string[][]>([]);
  let outputText = $state("");
  let outputFormat = $state<"CSV" | "TSV">("CSV");
  let delimiter = $state(",");
  let error = $state("");
  let fileInput: HTMLInputElement;

  function convert() {
    try {
      ({ headers, rows, csv: outputText } = recordsToCSV(jsonToRecords(source), outputFormat === "TSV" ? "\t" : delimiter));
      error = "";
    } catch (caught) {
      headers = [];
      rows = [];
      outputText = "";
      error = caught instanceof Error ? caught.message : "Could not convert this JSON.";
    }
  }
  function updateSource(value: string) { source = value; convert(); }
  async function copyOutput() {
    if (!outputText) return;
    try { await platform.copyText(outputText); notify(`${outputFormat} copied to clipboard.`); }
    catch { notify(`Could not copy ${outputFormat} to the clipboard.`, "error"); }
  }
  function downloadOutput() {
    if (!outputText) return;
    const mimeType = outputFormat === "TSV" ? "text/tab-separated-values;charset=utf-8" : "text/csv;charset=utf-8";
    const url = URL.createObjectURL(new Blob([outputText], { type: mimeType }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `converted.${outputFormat.toLowerCase()}`;
    link.click();
    URL.revokeObjectURL(url);
    notify(`${outputFormat} download started.`);
  }
  async function loadFile(file?: File) {
    if (!file) return;
    updateSource(await file.text());
    notify(`Loaded ${file.name}.`);
  }
  function dropFile(event: DragEvent) { event.preventDefault(); void loadFile(event.dataTransfer?.files[0]); }
  function clear() { source = ""; headers = []; rows = []; outputText = ""; error = ""; notify("JSON input cleared.", "info"); }
</script>

<ToolPage title="JSON to CSV / TSV" category="Converters" description="Turn JSON records into spreadsheet-ready CSV or TSV. Preview the rows, then copy or download the result." backLabel="All converters" onBack={() => onNavigate("converters")}>
  <div class="converter-card">
    <section class="source-pane">
      <div class="pane-heading">
        <label for="json-source">JSON</label>
        <div class="actions">
          <button class="btn btn-small" onclick={() => updateSource(sample)}><RotateCcw size={14} />Sample</button>
          <button class="btn btn-small" onclick={() => fileInput.click()}><FileUp size={14} />Upload JSON</button>
          <input bind:this={fileInput} class="visually-hidden" type="file" accept=".json,application/json" onchange={(event) => loadFile(event.currentTarget.files?.[0])} />
        </div>
      </div>
      <div class="editor-wrap" role="region" aria-label="Drop JSON file or paste data" ondragover={(event) => event.preventDefault()} ondrop={dropFile}>
        <textarea id="json-source" class="editor" value={source} oninput={(event) => updateSource(event.currentTarget.value)} placeholder="Paste or drag and drop a JSON file" spellcheck="false"></textarea>
        {#if source.length === 0}<span class="drop-hint">Drop a JSON file here or paste text</span>{/if}
      </div>
    </section>

    <section class="result-pane">
      <div class="pane-heading">
        <div class="result-title"><span class="result-label">{outputFormat} preview</span><span class="row-count">{rows.length} {rows.length === 1 ? "row" : "rows"}</span></div>
        <div class="output-options">
          <button class="btn btn-small" onclick={copyOutput} disabled={!outputText}><Clipboard size={12} />Copy {outputFormat}</button>
          <label class="delimiter-label">Format
            <select bind:value={outputFormat} onchange={convert}>
              <option value="CSV">CSV</option>
              <option value="TSV">TSV</option>
            </select>
          </label>
          {#if outputFormat === "CSV"}<label class="delimiter-label">Delimiter
          <select bind:value={delimiter} onchange={convert}>
            <option value=",">Comma</option>
            <option value=";">Semicolon</option>
          </select>
          </label>{/if}
        </div>
      </div>
      <div class="table-frame">
        {#if headers.length > 0}
          <div class="table-scroll">
            <table>
              <thead><tr>{#each headers as header}<th>{header}</th>{/each}</tr></thead>
              <tbody>
                {#each rows as row}<tr>{#each headers as _, index}<td>{row[index] ?? ""}</td>{/each}</tr>{/each}
              </tbody>
            </table>
          </div>
        {:else}
          <div class="empty-preview"><span class="empty-icon">&lt;/&gt;</span><strong>Table preview</strong><span>Paste a JSON object or an array of objects to see the CSV rows.</span></div>
        {/if}
      </div>
    </section>

    {#if error}<p class="feedback error" role="alert">{error}</p>{/if}
    <div class="footer-actions">
      <button class="btn btn-small" onclick={downloadOutput} disabled={!outputText}><Download size={14} />Download {outputFormat}</button>
      <button class="btn btn-small clear-button" onclick={clear} disabled={!source}><Trash2 size={14} />Clear</button>
    </div>
  </div>
</ToolPage>
