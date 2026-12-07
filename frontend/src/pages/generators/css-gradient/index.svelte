<script lang="ts">
  import { Copy, Plus, Trash2 } from "@lucide/svelte";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  import { notify } from "$lib/notifications.svelte";
  import { platform } from "$lib/platform";

  type GradientMode = "linear" | "radial";
  type ColorStop = { color: string; position: number };

  let { onBack }: { onBack: () => void } = $props();
  let mode = $state<GradientMode>("linear");
  let angle = $state(135);
  let shape = $state<"circle" | "ellipse">("circle");
  let stops = $state<ColorStop[]>([
    { color: "#6D5CE8", position: 0 },
    { color: "#C65CE8", position: 52 },
    { color: "#F08A72", position: 100 },
  ]);

  const gradient = $derived.by(() => {
    const colorStops = stops
      .map((stop) => `${stop.color} ${stop.position}%`)
      .join(", ");
    return mode === "linear"
      ? `linear-gradient(${angle}deg, ${colorStops})`
      : `radial-gradient(${shape}, ${colorStops})`;
  });
  const cssCode = $derived(`background: ${gradient};`);

  function addStop() {
    if (stops.length >= 6) return;
    const ordered = [...stops].sort((a, b) => a.position - b.position);
    let gapIndex = 0;
    let largestGap = -1;
    for (let i = 0; i < ordered.length - 1; i += 1) {
      const gap = ordered[i + 1].position - ordered[i].position;
      if (gap > largestGap) {
        largestGap = gap;
        gapIndex = i;
      }
    }
    const position = Math.round(
      (ordered[gapIndex].position + ordered[gapIndex + 1].position) / 2,
    );
    stops = [...stops, { color: "#F2C14E", position }].sort(
      (a, b) => a.position - b.position,
    );
  }

  function removeStop(index: number) {
    if (stops.length <= 2) return;
    stops = stops.filter((_, stopIndex) => stopIndex !== index);
  }

  async function copyCSS() {
    try {
      await platform.copyText(cssCode);
      notify("Gradient CSS copied.");
    } catch {
      notify("Clipboard access is unavailable.", "error");
    }
  }
</script>

<ToolPage
  title="CSS Gradient Generator"
  category="Generators"
  description="Build a linear or radial gradient, tune its colors, and copy the CSS."
  backLabel="Generators"
  {onBack}
>
  <div class="gradient-layout">
    <section class="panel settings" aria-label="Gradient settings">
      <div class="section-heading">
        <p class="eyebrow">CONFIGURE</p>
        <h3>Gradient settings</h3>
      </div>

      <div class="settings-fields">
        <label>
          Gradient type
          <select bind:value={mode}>
            <option value="linear">Linear</option>
            <option value="radial">Radial</option>
          </select>
        </label>
        {#if mode === "linear"}
          <label class="angle-field">
            <span>Angle</span><output>{angle}°</output>
            <input type="range" min="0" max="360" bind:value={angle} />
          </label>
        {:else}
          <label>
            Shape
            <select bind:value={shape}>
              <option value="circle">Circle</option>
              <option value="ellipse">Ellipse</option>
            </select>
          </label>
        {/if}
      </div>

      <div class="stops-heading">
        <div>
          <p class="eyebrow">COLOR STOPS</p>
          <h3>Choose gradient colors</h3>
        </div>
        <button class="add-stop" disabled={stops.length >= 6} onclick={addStop}>
          <Plus size={14} />Add color
        </button>
      </div>
      <div class="stops-list">
        {#each stops as stop, index}
          <div class="color-stop">
            <label class="color-field">
              <span>Color {index + 1}</span>
              <span class="color-inputs">
                <input type="color" bind:value={stop.color} aria-label={`Choose color ${index + 1}`} />
                <input
                  class="hex-input"
                  value={stop.color}
                  aria-label={`Hex value for color ${index + 1}`}
                  oninput={(event) => {
                    const value = event.currentTarget.value;
                    if (/^#[\da-f]{6}$/i.test(value)) stop.color = value.toUpperCase();
                  }}
                />
              </span>
            </label>
            <label class="position-field">
              Position
              <span class="position-input">
                <input type="number" min="0" max="100" bind:value={stop.position} aria-label={`Position for color ${index + 1}`} />
                <span>%</span>
              </span>
            </label>
            <button
              class="remove-stop"
              aria-label={`Remove color ${index + 1}`}
              title="Remove color"
              disabled={stops.length <= 2}
              onclick={() => removeStop(index)}
            ><Trash2 size={14} /></button>
          </div>
        {/each}
      </div>
      <small class="help-text">Use 2 to 6 color stops. Positions control where each color appears.</small>
    </section>

    <section class="panel preview-panel" aria-label="Gradient preview and CSS">
      <div class="preview-heading">
        <div>
          <p class="eyebrow">PREVIEW</p>
          <h3>Your gradient</h3>
        </div>
      </div>
      <div class="gradient-preview" style={`background: ${gradient};`} role="img" aria-label="Generated CSS gradient"></div>
      <div class="css-output">
        <code>{cssCode}</code>
        <button class="copy-button" onclick={copyCSS}><Copy size={14} />Copy CSS</button>
      </div>
    </section>
  </div>
</ToolPage>

<style>
  .gradient-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
  .panel {
    min-width: 0;
    padding: 20px;
    border: 1px solid var(--border);
    border-radius: calc(var(--radius) + 2px);
    background: var(--card);
  }
  .section-heading,
  .stops-heading,
  .preview-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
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
  .settings-fields {
    display: grid;
    max-width: 760px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    margin-top: 18px;
  }
  label {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 7px;
    color: var(--foreground);
    font-size: 10px;
    font-weight: 600;
  }
  input,
  select {
    min-width: 0;
    border: 1px solid var(--border);
    border-radius: 7px;
    background: var(--background);
    color: var(--foreground);
    font: inherit;
    font-size: 11px;
  }
  select,
  input:not([type="color"]):not([type="range"]) {
    width: 100%;
    padding: 0 10px;
  }
  .angle-field {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
  }
  .angle-field input {
    grid-column: 1 / -1;
    width: 100%;
    accent-color: var(--primary);
  }
  output {
    color: var(--muted-foreground);
    font: 10px ui-monospace, monospace;
  }
  .stops-heading {
    max-width: 920px;
    margin: 22px 0 12px;
  }
  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 34px;
    padding: 0 10px;
    border: 1px solid var(--border);
    border-radius: 7px;
    background: var(--background);
    color: var(--foreground);
    font-size: 9px;
    cursor: pointer;
  }
  button:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
  .stops-list {
    display: grid;
    max-width: 920px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .color-stop {
    display: grid;
    min-width: 0;
    grid-template-columns: minmax(0, 1fr) 82px 30px;
    align-items: end;
    gap: 8px;
    padding: 10px;
    border: 1px solid var(--border);
    border-radius: 8px;
  }
  .color-inputs,
  .position-input {
    display: flex;
    min-width: 0;
    align-items: center;
    gap: 7px;
  }
  input[type="color"] {
    width: 36px;
    height: 35px;
    flex: 0 0 auto;
    padding: 3px;
    cursor: pointer;
  }
  .hex-input {
    text-transform: uppercase;
  }
  .position-input > span {
    color: var(--muted-foreground);
    font-size: 10px;
  }
  .remove-stop {
    width: 30px;
    min-height: 35px;
    padding: 0;
    color: var(--muted-foreground);
  }
  .help-text {
    display: block;
    margin-top: 10px;
    color: var(--muted-foreground);
    font-size: 9px;
  }
  .gradient-preview {
    min-height: 220px;
    margin: 14px 0;
    border: 1px solid var(--border);
    border-radius: 9px;
  }
  .css-output {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: var(--background);
  }
  .css-output code {
    min-width: 0;
    overflow-wrap: anywhere;
    color: var(--foreground);
    font: 10px/1.5 ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .copy-button {
    flex: 0 0 auto;
    border-color: var(--primary);
    background: var(--primary);
    color: var(--primary-foreground);
    font-weight: 600;
  }
  @media (max-width: 720px) {
    .settings-fields,
    .stops-list {
      grid-template-columns: 1fr;
    }
  }
  @media (max-width: 480px) {
    .panel {
      padding: 14px;
    }
    .color-stop {
      grid-template-columns: minmax(0, 1fr) 72px 30px;
      gap: 6px;
      padding: 8px;
    }
    .css-output {
      align-items: flex-start;
      flex-direction: column;
    }
    .copy-button {
      align-self: flex-end;
    }
  }
</style>
