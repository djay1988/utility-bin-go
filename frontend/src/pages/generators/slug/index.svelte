<script lang="ts">
  import { Copy, Link2 } from "@lucide/svelte";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  import { notify } from "$lib/notifications.svelte";
  import { platform } from "$lib/platform";

  type Separator = "-" | "_";

  let { onBack }: { onBack: () => void } = $props();
  let sourceText = $state("");
  let separator = $state<Separator>("-");
  let lowercase = $state(true);

  const slug = $derived(createSlug(sourceText, separator, lowercase));

  function createSlug(value: string, joiner: Separator, useLowercase: boolean) {
    let normalized = value
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/&/g, " and ");

    if (useLowercase) {
      normalized = normalized.toLowerCase();
    }

    const words = normalized
      .trim()
      .replace(/[^\p{L}\p{N}]+/gu, joiner)
      .replace(new RegExp(`${joiner === "-" ? "-" : "_"}{2,}`, "g"), joiner)
      .replace(new RegExp(`^\\${joiner}|\\${joiner}$`, "g"), "");

    return words;
  }

  async function copySlug() {
    if (!slug) return;

    try {
      await platform.copyText(slug);
      notify("Slug copied.");
    } catch {
      notify("Clipboard access is unavailable.", "error");
    }
  }
</script>

<ToolPage
  title="Slug Generator"
  category="Generators"
  description="Turn a title into a clean, URL-friendly slug."
  backLabel="Generators"
  {onBack}
>
  <div class="slug-layout">
    <section class="panel input-panel" aria-label="Slug settings">
      <p class="eyebrow">CONFIGURE</p>
      <h3>Source text</h3>

      <div class="input-fields">
        <div class="source-field">
          <label for="slug-source">Title or phrase</label>
          <textarea
            id="slug-source"
            bind:value={sourceText}
            rows="5"
            placeholder="For example: A Beginner’s Guide to Color & Design"
          ></textarea>
        </div>

        <label class="separator-field" for="slug-separator">Word separator
          <select id="slug-separator" bind:value={separator}>
            <option value="-">Hyphen (-)</option>
            <option value="_">Underscore (_)</option>
          </select>
        </label>

        <label class="toggle-option">
          <input type="checkbox" bind:checked={lowercase} />
          <span>Convert to lowercase</span>
        </label>
      </div>

      <p class="hint">
        Accents and punctuation are removed, and repeated separators are collapsed.
      </p>
    </section>

    <section class="panel output-panel" aria-label="Generated slug">
      <div class="output-heading">
        <div>
          <p class="eyebrow">OUTPUT</p>
          <h3>URL slug</h3>
        </div>
        <span class="output-icon"><Link2 size={16} /></span>
      </div>

      {#if slug}
        <div class="slug-output"><code>{slug}</code></div>
        <button class="copy-button" onclick={copySlug}>
          <Copy size={14} /> Copy slug
        </button>
      {:else}
        <div class="empty-output">Enter a title or phrase to create a slug.</div>
      {/if}
    </section>
  </div>
</ToolPage>

<style>
  .slug-layout {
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

  .input-fields {
    display: grid;
    max-width: 820px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    margin-top: 16px;
  }

  .source-field {
    grid-column: 1 / -1;
  }

  .input-fields label {
    margin: 0;
    color: var(--foreground);
    font-size: 10px;
    font-weight: 600;
  }

  .input-fields .source-field label {
    display: block;
    margin: 0 0 7px;
  }

  .separator-field {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }

  textarea,
  select {
    width: 100%;
    padding: 9px 10px;
    border: 1px solid var(--border);
    border-radius: 7px;
    background: var(--background);
    color: var(--foreground);
    font: inherit;
    font-size: 11px;
  }

  textarea {
    resize: vertical;
    line-height: 1.55;
  }

  .toggle-option {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 16px;
    color: var(--foreground);
    font-size: 10px;
  }

  .toggle-option input {
    accent-color: var(--primary);
  }

  .hint {
    margin: 16px 0 0;
    color: var(--muted-foreground);
    font-size: 9px;
    line-height: 1.55;
  }

  .output-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .output-icon {
    display: grid;
    width: 32px;
    height: 32px;
    place-items: center;
    border: 1px solid color-mix(in oklch, var(--primary) 25%, var(--border));
    border-radius: 8px;
    color: var(--primary);
  }

  .slug-output,
  .empty-output {
    display: flex;
    min-height: 82px;
    align-items: center;
    margin: 18px 0 12px;
    padding: 14px;
    border: 1px solid var(--border);
    border-radius: 7px;
    background: var(--background);
  }

  .slug-output code {
    overflow-wrap: anywhere;
    color: var(--foreground);
    font: 12px/1.6 ui-monospace, SFMono-Regular, Menlo, monospace;
  }

  .empty-output {
    justify-content: center;
    border-style: dashed;
    color: var(--muted-foreground);
    font-size: 10px;
    text-align: center;
  }

  .copy-button {
    display: flex;
    margin-left: auto;
    min-height: 34px;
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
    cursor: pointer;
  }

  @media (max-width: 620px) {
    .input-fields {
      grid-template-columns: 1fr;
    }
    .source-field {
      grid-column: 1;
    }
  }
</style>
