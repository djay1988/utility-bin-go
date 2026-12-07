<script lang="ts">
  import { Download, ImagePlus } from "@lucide/svelte";
  import { Dialogs } from "@wailsio/runtime";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  import { notify } from "$lib/notifications.svelte";
  import { platform } from "$lib/platform";

  type ImageFormat = "png" | "jpeg" | "svg";

  let { onBack }: { onBack: () => void } = $props();
  let width = $state(1200);
  let height = $state(800);
  let backgroundColor = $state("#E8ECF4");
  let textColor = $state("#465064");
  let label = $state("1200 × 800");
  let format = $state<ImageFormat>("png");

  const imageWidth = $derived(clampDimension(width));
  const imageHeight = $derived(clampDimension(height));
  const fontSize = $derived(
    Math.max(1, Math.round(Math.min(imageWidth, imageHeight) * 0.08)),
  );
  const labelLength = $derived(
    Math.max(1, Math.min(label.length * fontSize * 0.6, imageWidth - 24)),
  );

  function clampDimension(value: number) {
    return Math.max(1, Math.min(4096, Math.floor(Number(value) || 1)));
  }

  function escapeXml(value: string) {
    return value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function makeSvg() {
    const safeLabel = escapeXml(label);
    const text = safeLabel
      ? `<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-size="${fontSize}" fill="${textColor}" textLength="${labelLength}" lengthAdjust="spacingAndGlyphs">${safeLabel}</text>`
      : "";

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${imageWidth}" height="${imageHeight}" viewBox="0 0 ${imageWidth} ${imageHeight}"><rect width="100%" height="100%" fill="${backgroundColor}"/>${text}</svg>`;
  }

  async function makeRasterBlob(mimeType: "image/png" | "image/jpeg") {
    const canvas = document.createElement("canvas");
    canvas.width = imageWidth;
    canvas.height = imageHeight;

    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("Image rendering is unavailable.");
    }

    context.fillStyle = backgroundColor;
    context.fillRect(0, 0, imageWidth, imageHeight);

    if (label.trim()) {
      context.fillStyle = textColor;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.font = `${fontSize}px Arial, sans-serif`;

      const availableWidth = Math.max(1, imageWidth - 24);
      while (
        context.measureText(label).width > availableWidth &&
        Number(context.font.match(/^(\d+)/)?.[1] ?? fontSize) > 1
      ) {
        const currentSize = Number(
          context.font.match(/^(\d+)/)?.[1] ?? fontSize,
        );
        context.font = `${Math.max(1, currentSize - 1)}px Arial, sans-serif`;
      }

      context.fillText(label, imageWidth / 2, imageHeight / 2, availableWidth);
    }

    return new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) =>
          blob
            ? resolve(blob)
            : reject(new Error("Could not create the image file.")),
        mimeType,
        0.95,
      );
    });
  }

  async function downloadImage() {
    try {
      const extension = format;
      const blob =
        format === "svg"
          ? new Blob([makeSvg()], { type: "image/svg+xml;charset=utf-8" })
          : await makeRasterBlob(format === "png" ? "image/png" : "image/jpeg");
      const filename = `placeholder-${imageWidth}x${imageHeight}.${extension}`;

      if (platform.kind === "desktop") {
        const path = await Dialogs.SaveFile({
          Filename: filename,
          Title: "Save placeholder image",
          Filters: [
            {
              DisplayName: `${format.toUpperCase()} image`,
              Pattern: `*.${extension}`,
            },
          ],
        });

        if (!path) return;
        await platform.services.saveFile(path, await blobToBase64(blob));
      } else {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      }

      notify(`Saved ${filename}.`);
    } catch (caught) {
      const message =
        caught instanceof Error ? caught.message : "Could not save the image.";
      notify(message, "error");
    }
  }

  async function blobToBase64(blob: Blob) {
    const bytes = new Uint8Array(await blob.arrayBuffer());
    let binary = "";

    for (let index = 0; index < bytes.length; index += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000));
    }

    return btoa(binary);
  }
</script>

<ToolPage
  title="Placeholder Image Generator"
  category="Generators"
  description="Create simple placeholder images with custom dimensions, background, and label."
  backLabel="Generators"
  {onBack}
>
  <div class="image-generator-layout">
    <section class="panel settings" aria-label="Image settings">
      <p class="eyebrow">CONFIGURE</p>
      <div class="settings-fields">
        <div class="dimension-fields">
          <label>
            Width (px)<input
              type="number"
              min="1"
              max="4096"
              bind:value={width}
            />
          </label>
          <label>
            Height (px)<input
              type="number"
              min="1"
              max="4096"
              bind:value={height}
            />
          </label>
        </div>

        <div class="color-fields">
          <label>
            Background color
            <div class="color-input">
              <input type="color" bind:value={backgroundColor} /><code>
                {backgroundColor.toUpperCase()}
              </code>
            </div>
          </label>
          <label>
            Text color
            <div class="color-input">
              <input type="color" bind:value={textColor} /><code>
                {textColor.toUpperCase()}
              </code>
            </div>
          </label>
        </div>

        <label class="label-field">
          Label<input bind:value={label} placeholder="Optional image label" />
        </label>

        <div class="download-row">
          <label class="format-field">
            Download format<select bind:value={format}>
              <option value="png">PNG</option><option value="jpeg">
                JPEG
              </option><option value="svg">SVG</option>
            </select>
          </label>
          <button class="download-button" onclick={downloadImage}>
            <Download size={14} />Download {format.toUpperCase()}
          </button>
        </div>
      </div>
      <p class="hint">
        Images are generated locally. Dimensions can be set from 1 to 4096
        pixels.
      </p>
    </section>

    <section class="panel preview-panel" aria-label="Image preview">
      <div class="preview-heading">
        <div>
          <p class="eyebrow">PREVIEW</p>
          <h3>{imageWidth} × {imageHeight}</h3>
        </div>
        <span class="preview-icon"><ImagePlus size={16} /></span>
      </div>

      <div class="preview-frame">
        <svg
          viewBox={`0 0 ${imageWidth} ${imageHeight}`}
          role="img"
          aria-label={`Placeholder image ${imageWidth} by ${imageHeight}`}
        >
          <rect
            width={imageWidth}
            height={imageHeight}
            fill={backgroundColor}
          />
          {#if label.trim()}<text
              x={imageWidth / 2}
              y={imageHeight / 2}
              dominant-baseline="middle"
              text-anchor="middle"
              font-family="Arial, sans-serif"
              font-size={fontSize}
              fill={textColor}
              textLength={labelLength}
              lengthAdjust="spacingAndGlyphs"
            >
              {label}
            </text>{/if}
        </svg>
      </div>
    </section>
  </div>
</ToolPage>

<style>
  .image-generator-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
    align-items: start;
  }

  .panel {
    padding: 20px;
    border: 1px solid var(--border);
    border-radius: calc(var(--radius) + 2px);
    background: var(--card);
  }

  .eyebrow {
    margin: 0 0 5px;
    color: var(--primary);
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.12em;
  }

  h3 {
    margin: 0;
    color: var(--foreground);
    font-size: 15px;
    font-weight: 650;
  }

  label {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 7px;
    margin-top: 16px;
    color: var(--foreground);
    font-size: 10px;
    font-weight: 600;
  }

  .settings-fields {
    display: grid;
    max-width: 820px;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 14px;
    margin-top: 16px;
  }

  .settings-fields > label {
    margin-top: 0;
  }

  input,
  select {
    min-width: 0;
    padding: 9px;
    border: 1px solid var(--border);
    border-radius: 7px;
    background: var(--background);
    color: var(--foreground);
    font: inherit;
    font-size: 11px;
  }

  .dimension-fields,
  .color-fields {
    display: contents;
  }

  .dimension-fields label,
  .color-fields label {
    margin-top: 0;
  }

  .label-field {
    grid-column: 1 / 3;
  }

  .download-row {
    display: grid;
    grid-column: 3 / 5;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
    gap: 10px;
  }

  .format-field {
    margin-top: 0;
  }

  .color-input {
    display: flex;
    min-width: 0;
    align-items: center;
    gap: 7px;
  }

  .color-input input {
    width: 38px;
    height: 36px;
    padding: 3px;
    cursor: pointer;
  }

  .color-input code {
    overflow: hidden;
    color: var(--muted-foreground);
    font:
      9px ui-monospace,
      SFMono-Regular,
      Menlo,
      monospace;
    text-overflow: ellipsis;
  }

  .hint {
    margin: 16px 0;
    color: var(--muted-foreground);
    font-size: 9px;
    line-height: 1.55;
  }

  .download-button {
    display: flex;
    min-height: 35px;
    align-items: center;
    justify-content: center;
    gap: 7px;
    padding: 0 11px;
    border: 1px solid var(--primary);
    border-radius: 7px;
    background: var(--primary);
    color: var(--primary-foreground);
    font-size: 10px;
    font-weight: 600;
    white-space: nowrap;
    cursor: pointer;
  }

  .preview-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }

  .preview-icon {
    display: grid;
    width: 32px;
    height: 32px;
    place-items: center;
    border: 1px solid color-mix(in oklch, var(--primary) 25%, var(--border));
    border-radius: 8px;
    color: var(--primary);
  }

  .preview-frame {
    display: grid;
    min-height: 300px;
    place-items: center;
    overflow: hidden;
    padding: 12px;
    border: 1px dashed var(--border);
    border-radius: 8px;
    background-color: var(--background);
    background-image: linear-gradient(45deg, var(--border) 25%, transparent 25%),
      linear-gradient(-45deg, var(--border) 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, var(--border) 75%),
      linear-gradient(-45deg, transparent 75%, var(--border) 75%);
    background-position:
      0 0,
      0 8px,
      8px -8px,
      -8px 0;
    background-size: 16px 16px;
  }

  .preview-frame svg {
    display: block;
    width: 100%;
    max-height: 420px;
    object-fit: contain;
    box-shadow: 0 2px 12px rgb(0 0 0 / 12%);
  }

  @media (max-width: 620px) {
    .settings-fields {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .label-field {
      grid-column: 1 / -1;
    }
    .download-row {
      grid-column: 1 / -1;
    }
  }
</style>
