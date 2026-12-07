<script lang="ts">
  import { onMount } from "svelte";
  import { Copy } from "@lucide/svelte";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  import { platform } from "$lib/platform";
  import { notify } from "$lib/notifications.svelte";

  let { onBack }: { onBack: () => void } = $props();
  let now = $state(new Date());
  let dateValue = $state(toLocalDateInput(new Date()));
  let timeValue = $state(toLocalTimeInput(new Date()));
  let timestampValue = $state(String(Math.floor(Date.now() / 1000)));
  let timestampUnit = $state<"seconds" | "milliseconds">("seconds");
  const convertedTimestamp = $derived(dateValue && timeValue ? new Date(`${dateValue}T${timeValue}`).getTime() : NaN);
  const convertedDate = $derived.by(() => {
    const value = Number(timestampValue);
    if (!timestampValue.trim() || !Number.isFinite(value)) return null;
    const date = new Date(timestampUnit === "seconds" ? value * 1000 : value);
    return Number.isNaN(date.getTime()) ? null : date;
  });

  function toLocalDateInput(date: Date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }
  function toLocalTimeInput(date: Date) {
    return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}:${String(date.getSeconds()).padStart(2, "0")}`;
  }
  function refresh() { now = new Date(); }
  async function copy(value: string, label: string) {
    try { await platform.copyText(value); notify(`${label} copied.`); }
    catch { notify("Clipboard access is unavailable.", "error"); }
  }
  function formatDate(date: Date) {
    return new Intl.DateTimeFormat(undefined, { dateStyle: "full", timeStyle: "long" }).format(date);
  }
  function formatCurrentDateTime(date: Date) {
    return new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "medium" }).format(date);
  }
  onMount(() => {
    const timer = window.setInterval(refresh, 1000);
    return () => window.clearInterval(timer);
  });
</script>

<ToolPage title="Timestamp Generator" category="Generators" description="Get the current Unix timestamp or convert between dates and timestamps." backLabel="Generators" {onBack}>
  <div class="timestamp-grid">
    <section class="panel converter">
      <div class="converter-heading">
        <div><p class="eyebrow">CONVERT</p><h3>Date and timestamp</h3></div>
        <div class="current-timestamp" aria-label="Current Unix timestamp">
          <div class="current-date-time"><span>Current date and time</span><time datetime={now.toISOString()}>{formatCurrentDateTime(now)}</time></div>
          <div class="current-unix"><span>Unix timestamp</span><code>{Math.floor(now.getTime() / 1000)}</code><button aria-label="Copy current timestamp" onclick={() => copy(String(Math.floor(now.getTime() / 1000)), "Current timestamp")}><Copy size={13} />Copy</button></div>
        </div>
      </div>
      <div class="date-time-fields">
        <label>Date<input type="date" bind:value={dateValue} /></label>
        <label>Time<input type="time" step="1" bind:value={timeValue} /></label>
      </div>
      {#if Number.isFinite(convertedTimestamp)}
        <div class="conversion-output"><span>Unix seconds</span><code>{Math.floor(convertedTimestamp / 1000)}</code><span>Unix milliseconds</span><code>{convertedTimestamp}</code></div>
      {/if}
      <hr />
      <label>Unix timestamp<div class="input-with-select"><input bind:value={timestampValue} inputmode="decimal" placeholder="e.g. 1735689600" /><select bind:value={timestampUnit}><option value="seconds">Seconds</option><option value="milliseconds">Milliseconds</option></select></div></label>
      {#if convertedDate}<p class="date-readout result-date">{formatDate(convertedDate)}</p>{:else if timestampValue}<p class="error">Enter a valid Unix timestamp.</p>{/if}
    </section>

  </div>
</ToolPage>

<style>
  .timestamp-grid { display:grid; grid-template-columns:minmax(0,1fr); gap:14px; align-items:start; }
  .panel { padding:20px; border:1px solid var(--border); border-radius:calc(var(--radius) + 2px); background:var(--card); }
  .converter-heading { display:flex; align-items:center; justify-content:space-between; gap:16px; }
  .current-timestamp { display:grid; min-width:0; gap:4px; justify-items:end; }
  .current-date-time,.current-unix { display:flex; min-width:0; align-items:center; gap:8px; }
  .current-timestamp span { color:var(--muted-foreground); font-size:9px; white-space:nowrap; }
  .current-timestamp time,.current-timestamp code { color:var(--foreground); font:10px ui-monospace,SFMono-Regular,Menlo,monospace; }
  .current-unix button { padding:5px 7px; }
  .eyebrow { margin:0 0 5px; color:var(--primary); font-size:9px; font-weight:700; letter-spacing:.12em; }
  h3 { margin:0; color:var(--foreground); font-size:15px; font-weight:650; }
  .date-readout { margin:17px 0; color:var(--muted-foreground); font-size:11px; line-height:1.6; }
  .value-row { display:flex; align-items:center; justify-content:space-between; gap:9px; padding:12px 0; border-top:1px solid var(--border); }
  .value-row div { display:grid; gap:5px; min-width:0; }
  .value-row span,.conversion-output span { color:var(--muted-foreground); font-size:9px; }
  code { overflow-wrap:anywhere; color:var(--foreground); font:11px ui-monospace,SFMono-Regular,Menlo,monospace; }
  button { display:flex; align-items:center; gap:6px; padding:7px 9px; border:1px solid var(--border); border-radius:6px; background:var(--background); color:var(--foreground); font-size:9px; cursor:pointer; }
  label { display:flex; flex-direction:column; gap:7px; margin-top:16px; color:var(--foreground); font-size:10px; font-weight:600; }
  .date-time-fields { display:grid; max-width:520px; grid-template-columns:1.2fr 1fr; gap:9px; }
  input,select { min-width:0; padding:9px; border:1px solid var(--border); border-radius:7px; background:var(--background); color:var(--foreground); font:inherit; font-size:11px; }
  .input-with-select { display:flex; max-width:720px; gap:7px; }
  .input-with-select input { flex:1; }
  .conversion-output { display:grid; grid-template-columns:auto 1fr; gap:7px 12px; margin-top:13px; padding:11px; border:1px solid var(--border); border-radius:7px; }
  hr { margin:20px 0; border:0; border-top:1px solid var(--border); }
  .result-date { margin-bottom:0; }
  .error { color:#d54e4e; font-size:10px; }
  @media(max-width:700px) { .converter-heading { align-items:flex-start; flex-direction:column; } .current-timestamp { justify-items:start; } .current-date-time,.current-unix { flex-wrap:wrap; } }
</style>
