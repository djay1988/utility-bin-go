<script lang="ts">
  import { Copy, Dices } from "@lucide/svelte";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  import { platform } from "$lib/platform";
  import { notify } from "$lib/notifications.svelte";

  type DataKind = "names" | "emails" | "numbers";
  let { onBack }: { onBack: () => void } = $props();
  let kind = $state<DataKind>("names");
  let count = $state(10);
  let min = $state(1);
  let max = $state(1000);
  let output = $state<string[]>([]);

  const firstNames = [
    "Avery",
    "Jordan",
    "Morgan",
    "Riley",
    "Taylor",
    "Casey",
    "Quinn",
    "Jamie",
    "Cameron",
    "Skyler",
    "Drew",
    "Reese",
    "Alex",
    "Robin",
    "Sam",
  ];
  const lastNames = [
    "Parker",
    "Morgan",
    "Reed",
    "Bailey",
    "Hayes",
    "Brooks",
    "Rivera",
    "Gray",
    "Carter",
    "Bennett",
    "Foster",
    "Ellis",
    "Kim",
    "Patel",
    "Wright",
  ];
  const pick = <T,>(values: T[]) =>
    values[Math.floor(Math.random() * values.length)];
  const makePerson = () => ({ first: pick(firstNames), last: pick(lastNames) });
  const makeEmail = (first: string, last: string, index: number) =>
    `${first}.${last}${index + 1}@example.com`.toLowerCase();

  function clearOutput() {
    output = [];
  }

  function generate() {
    const total = Math.max(1, Math.min(100, Math.floor(Number(count) || 1)));
    count = total;
    if (kind === "numbers") {
      const low = Math.ceil(Math.min(Number(min) || 0, Number(max) || 0));
      const high = Math.floor(Math.max(Number(min) || 0, Number(max) || 0));
      output = Array.from({ length: total }, () =>
        String(Math.floor(Math.random() * (high - low + 1)) + low),
      );
      return;
    }
    output = Array.from({ length: total }, (_, index) => {
      const person = makePerson();
      return kind === "names"
        ? `${person.first} ${person.last}`
        : makeEmail(person.first, person.last, index);
    });
  }

  async function copyAll() {
    if (!output.length) return;
    const text = output.join("\n");
    try {
      await platform.copyText(text);
      notify(
        `${output.length} ${output.length === 1 ? "value" : "values"} copied.`,
      );
    } catch {
      notify("Clipboard access is unavailable.", "error");
    }
  }
</script>

<ToolPage
  title="Random Data Generator"
  category="Generators"
  description="Create sample names, email addresses, or numbers for testing."
  backLabel="Generators"
  {onBack}
>
  <div class="random-layout">
    <section class="panel config">
      <div class="config-heading">
        <p class="eyebrow">CONFIGURE</p>
      </div>
      <div class="config-fields">
        <label>
          Data type<select bind:value={kind} onchange={clearOutput}>
            <option value="names">Names</option><option value="emails">
              Email addresses
            </option><option value="numbers">Numbers</option>
          </select>
        </label>
        <label>
          Number to generate<input
            type="number"
            min="1"
            max="100"
            bind:value={count}
            oninput={clearOutput}
          />
        </label>
        {#if kind === "numbers"}
          <div class="range-fields">
            <label>
              Minimum<input
                type="number"
                bind:value={min}
                oninput={clearOutput}
              />
            </label><label>
              Maximum<input
                type="number"
                bind:value={max}
                oninput={clearOutput}
              />
            </label>
          </div>
        {/if}
      </div>
      <p class="note">
        Generated locally for test and placeholder data. Email addresses use the
        reserved example.com domain.
      </p>
      <button class="primary" onclick={generate}>
        <Dices size={15} />Generate data
      </button>
    </section>
    <section class="panel results">
      <div class="results-heading">
        <div>
          <p class="eyebrow">OUTPUT</p>
          <h3>
            Generated values {#if output.length}<span>
                {output.length}
              </span>{/if}
          </h3>
        </div>
        <button onclick={copyAll} disabled={!output.length}>
          <Copy size={14} />Copy all
        </button>
      </div>
      {#if output.length}
        <ol>
          {#each output as value}<li><code>{value}</code></li>{/each}
        </ol>
      {:else}<div class="empty">
          Choose a data type and generate values to see them here.
        </div>{/if}
    </section>
  </div>
</ToolPage>

<style>
  .random-layout {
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
  .config-heading {
    margin-bottom: 16px;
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
    margin-top: 0;
    color: var(--foreground);
    font-size: 10px;
    font-weight: 600;
  }
  .config-fields {
    display: grid;
    max-width: 700px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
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
  .range-fields {
    display: grid;
    grid-column: 1 / -1;
    min-width: 0;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 9px;
  }
  .range-fields label {
    min-width: 0;
  }
  .range-fields input {
    width: 100%;
    box-sizing: border-box;
  }
  .note {
    margin: 16px 0;
    color: var(--muted-foreground);
    font-size: 9px;
    line-height: 1.5;
  }
  button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    padding: 8px 10px;
    border: 1px solid var(--border);
    border-radius: 7px;
    background: var(--background);
    color: var(--foreground);
    font-size: 10px;
    font-weight: 550;
    cursor: pointer;
  }
  button:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
  button.primary {
    min-height: 35px;
    margin-left: auto;
    border-color: var(--primary);
    background: var(--primary);
    color: var(--primary-foreground);
  }
  .results-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 14px;
  }
  .results-heading h3 {
    display: flex;
    align-items: center;
    gap: 7px;
  }
  .results-heading h3 span {
    padding: 2px 6px;
    border-radius: 999px;
    background: var(--accent);
    color: var(--muted-foreground);
    font-size: 9px;
    font-weight: 500;
  }
  ol {
    max-height: 420px;
    overflow: auto;
    margin: 0;
    padding: 12px;
    border: 1px solid var(--border);
    border-radius: 7px;
    background: var(--background);
    color: var(--foreground);
    font:
      10px/1.7 ui-monospace,
      SFMono-Regular,
      Menlo,
      monospace;
  }
  ol {
    padding-left: 37px;
  }
  li {
    padding-left: 5px;
    overflow-wrap: anywhere;
  }
  code {
    overflow-wrap: anywhere;
  }
  .empty {
    display: grid;
    min-height: 160px;
    place-items: center;
    padding: 20px;
    border: 1px dashed var(--border);
    border-radius: 7px;
    color: var(--muted-foreground);
    font-size: 10px;
    text-align: center;
  }
  @media (max-width: 560px) {
    .config-fields {
      grid-template-columns: 1fr;
    }
    .range-fields {
      grid-column: 1;
    }
  }
</style>
