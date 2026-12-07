<script lang="ts">
  import { Download } from "@lucide/svelte";
  import { Dialogs } from "@wailsio/runtime";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  import { platform } from "$lib/platform";
  import { notify } from "$lib/notifications.svelte";
  import { encodeQRCode } from "./encode";

  let { onBack }: { onBack: () => void } = $props();
  let kind = $state("text");
  let content = $state("");
  let name = $state("");
  let phone = $state("");
  let email = $state("");
  let format = $state<"svg" | "png" | "jpeg">("svg");
  let svgElement = $state<SVGSVGElement>();
  const payload = $derived(kind === "contact"
    ? `BEGIN:VCARD\nVERSION:3.0\nFN:${name}\nTEL:${phone}\nEMAIL:${email}\nEND:VCARD`
    : content.trim());
  const matrix = $derived.by(() => {
    if (!payload) return [];
    try { return encodeQRCode(payload); } catch { return []; }
  });
  const error = $derived(payload && !matrix.length ? "Keep the content under 78 UTF-8 bytes for this offline QR generator." : "");

  async function download() {
    if (!svgElement) return;
    try {
      let blob: Blob;
      if (format === "svg") {
        blob = new Blob([new XMLSerializer().serializeToString(svgElement)], { type: "image/svg+xml;charset=utf-8" });
      } else {
        const canvas = document.createElement("canvas");
        const scale = 12, quietZone = 4;
        canvas.width = canvas.height = (matrix.length + quietZone * 2) * scale;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Canvas is unavailable.");
        context.fillStyle = "#ffffff"; context.fillRect(0, 0, canvas.width, canvas.height);
        context.fillStyle = "#000000";
        matrix.forEach((row, y) => row.forEach((dark, x) => {
          if (dark) context.fillRect((x + quietZone) * scale, (y + quietZone) * scale, scale, scale);
        }));
        blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob((result) => result ? resolve(result) : reject(new Error("Could not render image.")), format === "png" ? "image/png" : "image/jpeg", 0.95));
      }
      const bytes = new Uint8Array(await blob.arrayBuffer());
      let binary = "";
      for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
      const encoded = btoa(binary);
      const filename = `qr-code.${format}`;
      if (platform.kind === "desktop") {
        const path = await Dialogs.SaveFile({ Filename: filename, Title: "Save QR code", Filters: [{ DisplayName: `${format.toUpperCase()} image`, Pattern: `*.${format}` }] });
        if (!path) return;
        await platform.services.saveFile(path, encoded);
      } else {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url; link.download = filename; link.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      }
      notify(`Saved ${filename}.`);
    } catch (caught) {
      notify(caught instanceof Error ? caught.message : "Could not save the QR code.", "error");
    }
  }
</script>

<ToolPage title="QR Code Generator" category="Generators" description="Create a QR code from text, a link, or contact details." backLabel="Generators" {onBack}>
  <div class="qr-workspace">
    <div class="qr-layout">
    <section class="settings">
      <div class="config-heading"><p class="eyebrow">CONFIGURE</p><h3>QR code settings</h3></div>
      <div class="settings-fields">
        <label>Content type<select bind:value={kind}><option value="text">Text</option><option value="url">URL</option><option value="contact">Contact card</option></select></label>
        {#if kind === "contact"}
          <label>Name<input bind:value={name} placeholder="Ada Lovelace" /></label>
          <label>Phone<input bind:value={phone} placeholder="+1 555 0100" /></label>
          <label>Email<input bind:value={email} type="email" placeholder="ada@example.com" /></label>
        {:else}
          <label class="content-field">{kind === "url" ? "Website URL" : "Text"}<textarea bind:value={content} rows="5" placeholder={kind === "url" ? "https://example.com" : "Enter text to encode"}></textarea></label>
        {/if}
      </div>
      <p class:error>{error || "Generated locally. Content stays on this device."}</p>
    </section>
    <section class="preview" aria-label="QR code preview">
      {#if matrix.length}
        <svg bind:this={svgElement} viewBox={`-4 -4 ${matrix.length + 8} ${matrix.length + 8}`} role="img" aria-label="Generated QR code" xmlns="http://www.w3.org/2000/svg">
          <rect x="-4" y="-4" width={matrix.length + 8} height={matrix.length + 8} fill="white" />
          {#each matrix as row, y}{#each row as dark, x}{#if dark}<rect {x} {y} width="1" height="1" fill="black" />{/if}{/each}{/each}
        </svg>
        <label class="format-label">Download format<select bind:value={format}><option value="svg">SVG</option><option value="png">PNG</option><option value="jpeg">JPEG</option></select></label>
        <button onclick={download}><Download size={15} /> Download {format.toUpperCase()}</button>
      {:else}<div class="empty">Your QR code will appear here.</div>{/if}
    </section>
    </div>
  </div>
</ToolPage>

<style>
  .qr-workspace { padding:20px; border:1px solid var(--border); border-radius:calc(var(--radius) + 2px); background:var(--card); }
  .qr-layout { display:grid; grid-template-columns:minmax(0,1fr) 280px; gap:22px; align-items:stretch; }
  .settings,.preview { display:flex; min-width:0; flex-direction:column; gap:14px; }
  .config-heading { margin-bottom:2px; }
  .eyebrow { margin:0 0 5px; color:var(--primary); font-size:9px; font-weight:700; letter-spacing:.12em; }
  h3 { margin:0; color:var(--foreground); font-size:15px; font-weight:650; }
  .settings-fields { display:grid; max-width:820px; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; }
  label { display:flex; flex-direction:column; gap:6px; color:var(--foreground); font-size:11px; font-weight:600; }
  .content-field { grid-column:1 / -1; }
  input,textarea,select { width:100%; padding:9px 10px; border:1px solid var(--border); border-radius:7px; background:var(--background); color:var(--foreground); font:inherit; font-weight:400; }
  textarea { resize:vertical; }
  .settings > p { max-width:820px; margin:0; color:var(--muted-foreground); font-size:10px; line-height:1.5; }
  .settings > p.error { color:#d54e4e; }
  .preview { align-items:center; justify-content:center; padding-left:22px; border-left:1px solid var(--border); }
  .preview > button { align-self:flex-end; }
  .format-label { display:flex; width:min(100%,280px); flex-direction:column; gap:6px; color:var(--foreground); font-size:10px; }
  .format-label select { padding:8px; border:1px solid var(--border); border-radius:7px; background:var(--background); color:var(--foreground); }
  svg { width:min(100%,240px); height:auto; image-rendering:pixelated; }
  button { display:flex; align-items:center; justify-content:center; gap:7px; min-height:34px; padding:0 12px; border:1px solid var(--primary); border-radius:7px; background:var(--primary); color:var(--primary-foreground); font-size:10px; font-weight:600; cursor:pointer; }
  .empty { display:grid; width:100%; min-height:240px; place-items:center; border:1px dashed var(--border); border-radius:8px; color:var(--muted-foreground); font-size:10px; }
  @media(max-width:760px) {
    .qr-layout { grid-template-columns:minmax(0,1fr); }
    .preview { padding:18px 0 0; border-top:1px solid var(--border); border-left:0; }
    .settings-fields { grid-template-columns:1fr; }
    .content-field { grid-column:1; }
  }
</style>
