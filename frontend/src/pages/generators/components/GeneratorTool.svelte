<script lang="ts">
  import { Check, Clipboard, Copy, RefreshCw, Sparkles } from "@lucide/svelte";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  import { platform } from "$lib/platform";
  import { notify } from "$lib/notifications.svelte";
  import CountField from "./CountField.svelte";
  import RangeField from "./RangeField.svelte";
  import SelectField from "./SelectField.svelte";
  import ToggleCard from "./ToggleCard.svelte";
  import { makeUUIDs } from "../uuid/generate";
  import { makePasswords } from "../password/generate";

  type Generator = "uuid" | "password";
  let { mode, onBack }: { mode: Generator; onBack: () => void } = $props();
  const active = $derived(mode);
  let version = $state<string>("v4");
  let count = $state(5);
  let uppercase = $state(false);
  let hyphens = $state(true);
  let length = $state(24);
  let includeLower = $state(true);
  let includeUpper = $state(true);
  let includeNumbers = $state(true);
  let includeSymbols = $state(false);
  let excludeAmbiguous = $state(false);
  let output = $state<string[]>([]);
  let busy = $state(false);
  let generatedAt = $state("");
  async function generate() {
    busy = true;
    try {
      if (active === "uuid") {
        await platform.services.uuid();
        output = makeUUIDs(
          count,
          version === "v7" ? "v7" : "v4",
          uppercase,
          hyphens,
        );
      } else {
        const passwords = makePasswords(count, length, {
          lower: includeLower,
          upper: includeUpper,
          numbers: includeNumbers,
          symbols: includeSymbols,
          excludeAmbiguous,
        });
        if (!passwords) {
          notify("Choose at least one character set.", "error");
          return;
        }
        output = passwords;
      }
      generatedAt = new Intl.DateTimeFormat(undefined, {
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date());
    } catch {
      notify(
        "Could not generate values. Check that secure randomness is available.",
        "error",
      );
    } finally {
      busy = false;
    }
  }
  async function copy(values = output) {
    if (!values.length) return;
    try {
      await platform.copyText(values.join("\n"));
      notify(
        values.length === 1
          ? "Copied to clipboard."
          : `${values.length} values copied.`,
      );
    } catch {
      notify("Clipboard access is unavailable.", "error");
    }
  }
</script>

<ToolPage
  title={active === "uuid" ? "UUID Generator" : "Password Generator"}
  category="Generators"
  backLabel="Generators"
  {onBack}
  description={active === "uuid"
    ? "Create universally unique identifiers for apps, records, and test data."
    : "Generate strong passwords that meet your character requirements."}
>
  <div class="generator-layout">
    <section class="generator-workspace" aria-label="Generator settings">
      <div class="workspace-heading">
        <div>
          <p class="section-kicker">CONFIGURE</p>
          <h3>
            {active === "uuid" ? "UUID generator" : "Password generator"}
          </h3>
          <p>
            {active === "uuid"
              ? "Create universally unique identifiers for apps, records, and test data."
              : "Generate strong passwords that meet your character requirements."}
          </p>
        </div>
        <span class="local-badge"><span></span>Local generation</span>
      </div>
      <div class="settings-grid">
        {#if active === "uuid"}
          <SelectField
            label="UUID version"
            help="v7 includes a Unix timestamp for natural sorting."
            options={[
              { value: "v4", label: "Version 4 · Random" },
              { value: "v7", label: "Version 7 · Time ordered" },
            ]}
            bind:value={version}
          />
          <CountField
            label="Number to generate"
            help="Generate between 1 and 100 UUIDs."
            bind:value={count}
          />
          <fieldset class="field-wide">
            <legend>Formatting</legend>
            <ToggleCard
              title="Uppercase"
              description="Use A–F instead of a–f"
              bind:checked={uppercase}
            />
            <ToggleCard
              title="Include hyphens"
              description="Keep the standard 8-4-4-4-12 format"
              bind:checked={hyphens}
            />
          </fieldset>
        {:else}
          <RangeField
            label="Length"
            help="Choose a length from 4 to 128 characters."
            min={4}
            max={128}
            bind:value={length}
          />
          <CountField
            label="Number to generate"
            help="Generate between 1 and 100 passwords."
            bind:value={count}
          />
          <fieldset class="field-wide">
            <legend>Character sets</legend>
            <ToggleCard
              title="Lowercase letters"
              description="abcdefghijklmnopqrstuvwxyz"
              monospace
              bind:checked={includeLower}
            />
            <ToggleCard
              title="Uppercase letters"
              description="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
              monospace
              bind:checked={includeUpper}
            />
            <ToggleCard
              title="Numbers"
              description="0123456789"
              monospace
              bind:checked={includeNumbers}
            />
            <ToggleCard
              title="Symbols"
              description={"!@#$%^&*()-_=+[]{};:,.?"}
              monospace
              bind:checked={includeSymbols}
            />
            <ToggleCard
              title="Exclude ambiguous characters"
              description="Skip characters like 0, O, 1, I, and l"
              bind:checked={excludeAmbiguous}
            />
          </fieldset>
        {/if}
      </div>
      <div class="generate-row">
        <span class="privacy-note"
          ><Check size={14} />Values stay on this device</span
        ><button class="generate-button" disabled={busy} onclick={generate}
          ><RefreshCw size={15} class={busy ? "spin" : ""} />{output.length
            ? "Generate again"
            : "Generate"}</button
        >
      </div>
    </section>
    <section class="result-panel" aria-label="Generated results">
      <div class="result-heading">
        <div>
          <p class="section-kicker">OUTPUT</p>
          <h3>
            Generated values {#if output.length}<span>{output.length}</span
              >{/if}
          </h3>
        </div>
        <button
          class="copy-all"
          disabled={!output.length}
          onclick={() => copy()}><Copy size={14} />Copy all</button
        >
      </div>
      {#if output.length}<div class="result-list">
          {#each output as value, index}<div class="result-item">
              <span class="result-index"
                >{String(index + 1).padStart(2, "0")}</span
              ><code>{value}</code><button
                class="copy-one"
                aria-label={`Copy value ${index + 1}`}
                title="Copy value"
                onclick={() => copy([value])}><Clipboard size={14} /></button
              >
            </div>{/each}
        </div>
        <div class="result-foot">
          <span>Generated {generatedAt}</span><span
            >{output.length} {output.length === 1 ? "value" : "values"}</span
          >
        </div>
      {:else}<div class="empty-results">
          <span class="empty-symbol"><Sparkles size={18} /></span><strong
            >Your results will appear here</strong
          ><span>Adjust your settings, then generate a fresh set.</span>
        </div>{/if}
    </section>
  </div>
</ToolPage>

<style>
  .generator-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
    gap: 14px;
    align-items: start;
  }
  .generator-workspace,
  .result-panel {
    border: 1px solid var(--border);
    border-radius: calc(var(--radius) + 2px);
    background: var(--card);
  }
  .local-badge span {
    width: 6px;
    height: 6px;
    flex: 0 0 auto;
    margin-top: 3px;
    border-radius: 50%;
    background: var(--primary);
  }
  .generator-workspace {
    padding: 20px;
  }
  .workspace-heading,
  .result-heading {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 14px;
  }
  .section-kicker {
    margin: 0 0 6px;
    color: var(--primary);
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.12em;
  }
  h3 {
    margin: 0;
    color: var(--foreground);
    font-size: 16px;
    font-weight: 650;
    letter-spacing: -0.025em;
  }
  .workspace-heading > div > p:last-child {
    max-width: 460px;
    margin: 7px 0 0;
    color: var(--muted-foreground);
    font-size: 11px;
    line-height: 1.5;
  }
  .local-badge {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 5px 8px;
    border: 1px solid var(--border);
    border-radius: 999px;
    color: var(--muted-foreground);
    font-size: 9px;
    white-space: nowrap;
  }
  .local-badge span {
    margin: 0;
  }
  .settings-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px 16px;
    margin-top: 22px;
  }
  .field-wide {
    grid-column: 1/-1;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    margin: 0;
    padding: 0;
    border: 0;
  }
  .field-wide legend {
    grid-column: 1/-1;
    margin-bottom: 2px;
    color: var(--foreground);
    font-size: 10px;
    font-weight: 620;
  }
  .generate-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-top: 20px;
    padding-top: 15px;
    border-top: 1px solid var(--border);
  }
  .privacy-note {
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--muted-foreground);
    font-size: 9px;
  }
  .privacy-note svg {
    color: var(--primary);
  }
  .generate-button,
  .copy-all {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    min-height: 34px;
    padding: 0 12px;
    border: 1px solid var(--primary);
    border-radius: 7px;
    background: var(--primary);
    color: var(--primary-foreground);
    font-size: 10px;
    font-weight: 600;
    cursor: pointer;
  }
  .generate-button:disabled {
    opacity: 0.65;
    cursor: wait;
  }
  .spin {
    animation: spin 1s linear infinite;
  }
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
  .result-panel {
    grid-column: 2;
    padding: 17px 20px 12px;
  }
  .result-heading {
    align-items: center;
    margin-bottom: 12px;
  }
  .result-heading h3 {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 13px;
  }
  .result-heading h3 span {
    padding: 2px 6px;
    border-radius: 999px;
    background: var(--accent);
    color: var(--muted-foreground);
    font-size: 9px;
    font-weight: 500;
  }
  .copy-all {
    min-height: 29px;
    border-color: var(--border);
    background: var(--background);
    color: var(--foreground);
    font-size: 9px;
  }
  .copy-all:hover:not(:disabled),
  .copy-one:hover {
    border-color: var(--primary);
    color: var(--primary);
  }
  .copy-all:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
  .result-list {
    max-height: 250px;
    overflow: auto;
    border: 1px solid var(--border);
    border-radius: 7px;
  }
  .result-item {
    display: flex;
    min-height: 39px;
    align-items: center;
    gap: 11px;
    padding: 0 9px;
    border-bottom: 1px solid var(--border);
  }
  .result-item:last-child {
    border-bottom: 0;
  }
  .result-index {
    color: var(--muted-foreground);
    font:
      9px ui-monospace,
      monospace;
  }
  .result-item code {
    min-width: 0;
    flex: 1;
    overflow-wrap: anywhere;
    color: var(--foreground);
    font:
      10px/1.5 ui-monospace,
      SFMono-Regular,
      Menlo,
      monospace;
  }
  .copy-one {
    display: grid;
    width: 26px;
    height: 26px;
    flex: 0 0 auto;
    place-items: center;
    border: 1px solid transparent;
    border-radius: 5px;
    background: transparent;
    color: var(--muted-foreground);
    cursor: pointer;
  }
  .result-foot {
    display: flex;
    justify-content: space-between;
    padding: 9px 1px 0;
    color: var(--muted-foreground);
    font-size: 9px;
  }
  .empty-results {
    display: flex;
    min-height: 125px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border: 1px dashed var(--border);
    border-radius: 7px;
    color: var(--muted-foreground);
    font-size: 9px;
  }
  .empty-results strong {
    color: var(--foreground);
    font-size: 10px;
    font-weight: 600;
  }
  .empty-symbol {
    display: grid;
    width: 32px;
    height: 32px;
    margin-bottom: 2px;
    place-items: center;
    border: 1px solid var(--border);
    border-radius: 9px;
    color: var(--primary);
  }
  @media (max-width: 850px) {
    .generator-layout {
      grid-template-columns: 1fr;
    }
    .result-panel {
      grid-column: 1;
    }
  }
  @media (max-width: 560px) {
    .generator-workspace {
      padding: 15px;
    }
    .settings-grid {
      grid-template-columns: 1fr;
    }
    .field-wide {
      grid-column: 1;
      grid-template-columns: 1fr;
    }
    .field-wide legend {
      grid-column: 1;
    }
    .workspace-heading {
      flex-direction: column;
    }
    .result-panel {
      padding: 14px;
    }
  }
</style>
