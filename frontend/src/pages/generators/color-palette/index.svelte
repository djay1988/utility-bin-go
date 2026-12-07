<script lang="ts">
  import { Copy, Palette } from "@lucide/svelte";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  import { platform } from "$lib/platform";
  import { notify } from "$lib/notifications.svelte";

  type Harmony = "analogous" | "complementary" | "triadic" | "monochrome";
  type PaletteSize = 3 | 5 | 7 | 10;
  type ColorValue = {
    hex: string;
    rgb: string;
    hsl: string;
    background: string;
  };
  let { onBack }: { onBack: () => void } = $props();
  let baseColor = $state("#6D5CE8");
  let harmony = $state<Harmony>("analogous");
  let colorCount = $state<PaletteSize>(5);
  const harmonyDescriptions: Record<Harmony, string> = {
    analogous:
      "Neighboring hues on the color wheel for a smooth, cohesive palette.",
    complementary:
      "Opposite hues for strong contrast, balanced with nearby accents.",
    triadic: "Three evenly spaced hues for a colorful, balanced combination.",
    monochrome: "One hue in lighter and darker shades for a unified look.",
  };

  function toHex(value: number) {
    return Math.round(value).toString(16).padStart(2, "0").toUpperCase();
  }
  function colorAt(
    hue: number,
    saturation: number,
    lightness: number,
  ): ColorValue {
    const h = ((hue % 360) + 360) % 360;
    const s = Math.max(0, Math.min(100, saturation)) / 100;
    const l = Math.max(0, Math.min(100, lightness)) / 100;
    const chroma = (1 - Math.abs(2 * l - 1)) * s;
    const x = chroma * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - chroma / 2;
    let rgb: number[];
    if (h < 60) rgb = [chroma, x, 0];
    else if (h < 120) rgb = [x, chroma, 0];
    else if (h < 180) rgb = [0, chroma, x];
    else if (h < 240) rgb = [0, x, chroma];
    else if (h < 300) rgb = [x, 0, chroma];
    else rgb = [chroma, 0, x];
    const channels = rgb.map((channel) => Math.round((channel + m) * 255));
    const hex = `#${channels.map(toHex).join("")}`;
    return {
      hex,
      rgb: `rgb(${channels.join(", ")})`,
      hsl: `hsl(${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%)`,
      background: hex,
    };
  }
  function parseBase(value: string) {
    const channels = value
      .match(/[a-f\d]{2}/gi)
      ?.map((part) => parseInt(part, 16)) ?? [109, 92, 232];
    const [r, g, b] = channels.map((channel) => channel / 255);
    const max = Math.max(r, g, b),
      min = Math.min(r, g, b),
      delta = max - min;
    let h = 0;
    if (delta) {
      if (max === r) h = 60 * (((g - b) / delta) % 6);
      else if (max === g) h = 60 * ((b - r) / delta + 2);
      else h = 60 * ((r - g) / delta + 4);
    }
    const l = (max + min) / 2;
    const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
    return { hue: (h + 360) % 360, saturation: s * 100, lightness: l * 100 };
  }
  const palette = $derived.by(() => {
    const base = parseBase(baseColor);
    if (harmony === "monochrome") {
      return Array.from({ length: colorCount }, (_, index) => {
        const lightness = 18 + (index / (colorCount - 1)) * 64;
        return colorAt(base.hue, base.saturation, lightness);
      });
    }
    if (harmony === "analogous") {
      return Array.from({ length: colorCount }, (_, index) => {
        const offset = (index / (colorCount - 1) - 0.5) * 80;
        return colorAt(base.hue + offset, base.saturation, base.lightness);
      });
    }

    const centers = harmony === "complementary" ? [0, 180] : [0, 120, 240];
    return Array.from({ length: colorCount }, (_, index) => {
      const sector = index % centers.length;
      const position = Math.floor(index / centers.length);
      const sectorCount = Math.ceil((colorCount - sector) / centers.length);
      const offsetWithinSector =
        sectorCount < 2 ? 0 : (position / (sectorCount - 1) - 0.5) * 40;
      return colorAt(
        base.hue + centers[sector] + offsetWithinSector,
        base.saturation,
        base.lightness,
      );
    });
  });

  async function copy(value: string, label: string) {
    try {
      await platform.copyText(value);
      notify(`${label} copied.`);
    } catch {
      notify("Clipboard access is unavailable.", "error");
    }
  }
  async function copyAll() {
    await copy(
      palette.map((color) => color.hex).join("\n"),
      "Palette HEX values",
    );
  }
</script>

<ToolPage
  title="Color Palette Generator"
  category="Generators"
  description="Build a color palette from a base color and copy values in HEX, RGB, or HSL."
  backLabel="Generators"
  {onBack}
>
  <div class="palette-layout">
    <section class="panel controls">
      <div class="title-row">
        <span class="icon"><Palette size={17} /></span>
        <div>
          <p class="eyebrow">CONFIGURE</p>
          <h3>Palette settings</h3>
        </div>
      </div>
      <div class="control-fields">
        <label>
          Base color
          <div class="color-field">
            <input
              type="color"
              bind:value={baseColor}
              aria-label="Choose base color"
            /><input
              class="hex-input"
              value={baseColor.toUpperCase()}
              oninput={(event) => {
                const value = event.currentTarget.value;
                if (/^#[\da-f]{6}$/i.test(value)) baseColor = value;
              }}
            />
          </div>
        </label>
        <label>
          Color harmony<select bind:value={harmony}>
            <option value="analogous">Analogous</option><option
              value="complementary"
            >
              Complementary
            </option><option value="triadic">Triadic</option><option
              value="monochrome"
            >
              Monochromatic shades
            </option>
          </select>
        </label>
        <label>
          Number of colors<select bind:value={colorCount}>
            <option value={3}>3 colors</option>
            <option value={5}>5 colors</option>
            <option value={7}>7 colors</option>
            <option value={10}>10 colors</option>
          </select>
        </label>
        <span class="harmony-description">{harmonyDescriptions[harmony]}</span>
      </div>
      <button class="copy-all" onclick={copyAll}>
        <Copy size={14} />Copy all HEX
      </button>
    </section>
    <section
      class="palette-panel"
      style={`--palette-columns: ${Math.min(palette.length, 5)}`}
      aria-label="Generated color palette"
    >
      {#each palette as color, index}
        <article class="swatch">
          <div class="swatch-color" style={`background:${color.background}`}>
            <span>{String(index + 1).padStart(2, "0")}</span>
          </div>
          <div class="swatch-values">
            <button onclick={() => copy(color.hex, "HEX value")}>
              <span>HEX</span><code>{color.hex}</code><Copy size={12} />
            </button>
            <button onclick={() => copy(color.rgb, "RGB value")}>
              <span>RGB</span><code>{color.rgb}</code><Copy size={12} />
            </button>
            <button onclick={() => copy(color.hsl, "HSL value")}>
              <span>HSL</span><code>{color.hsl}</code><Copy size={12} />
            </button>
          </div>
        </article>
      {/each}
    </section>
  </div>
</ToolPage>

<style>
  .palette-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
    align-items: start;
  }
  .panel,
  .palette-panel {
    border: 1px solid var(--border);
    border-radius: calc(var(--radius) + 2px);
    background: var(--card);
  }
  .panel {
    padding: 19px;
  }
  .title-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .control-fields {
    display: grid;
    max-width: 920px;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px;
  }
  .icon {
    display: grid;
    width: 34px;
    height: 34px;
    place-items: center;
    border: 1px solid color-mix(in oklch, var(--primary) 25%, var(--border));
    border-radius: 9px;
    color: var(--primary);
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
    flex-direction: column;
    gap: 7px;
    margin-top: 18px;
    color: var(--foreground);
    font-size: 10px;
    font-weight: 600;
  }
  .control-fields label {
    margin-top: 18px;
  }
  .color-field {
    display: flex;
    gap: 8px;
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
  input[type="color"] {
    width: 48px;
    height: 38px;
    padding: 3px;
    cursor: pointer;
  }
  .hex-input {
    flex: 1;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .harmony-description {
    grid-column: 2 / 4;
    min-height: 28px;
    margin: 0;
    color: var(--muted-foreground);
    font-size: 9px;
    line-height: 1.5;
  }
  button {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 7px 8px;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: var(--background);
    color: var(--foreground);
    font-size: 9px;
    cursor: pointer;
  }
  button:hover {
    border-color: var(--primary);
    color: var(--primary);
  }
  .copy-all {
    margin-left: auto;
    min-height: 34px;
    padding: 0 11px;
    border-color: var(--primary);
    background: var(--primary);
    color: var(--primary-foreground);
    font-size: 10px;
    font-weight: 600;
  }
  .copy-all:hover {
    color: var(--primary-foreground);
  }
  .palette-panel {
    display: grid;
    grid-template-columns: repeat(var(--palette-columns), minmax(0, 1fr));
    overflow: hidden;
  }
  .swatch {
    min-width: 0;
    border-right: 1px solid var(--border);
  }
  .swatch:last-child {
    border-right: 0;
  }
  .swatch-color {
    display: flex;
    height: 170px;
    align-items: flex-start;
    justify-content: flex-end;
    padding: 10px;
  }
  .swatch-color span {
    padding: 4px 6px;
    border-radius: 5px;
    background: rgba(0, 0, 0, 0.2);
    color: white;
    font-size: 9px;
  }
  .swatch-values {
    display: grid;
    gap: 5px;
    padding: 8px;
  }
  .swatch-values button {
    width: 100%;
    justify-content: space-between;
    gap: 4px;
    padding: 6px 5px;
  }
  .swatch-values button span {
    color: var(--muted-foreground);
    font-size: 8px;
  }
  code {
    overflow: hidden;
    color: var(--foreground);
    font:
      8px ui-monospace,
      SFMono-Regular,
      Menlo,
      monospace;
    text-overflow: ellipsis;
  }

  @media (max-width: 620px) {
    .control-fields {
      grid-template-columns: 1fr;
    }
    .harmony-description {
      grid-column: 1;
    }
    .palette-panel {
      grid-template-columns: 1fr;
    }
    .swatch {
      display: grid;
      grid-template-columns: 85px 1fr;
      border-right: 0;
      border-bottom: 1px solid var(--border);
    }
    .swatch:last-child {
      border-bottom: 0;
    }
    .swatch-color {
      height: auto;
      min-height: 120px;
    }
    .swatch-values {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      align-content: center;
    }
  }
</style>
