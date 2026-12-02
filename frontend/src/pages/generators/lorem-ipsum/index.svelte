<script lang="ts">
  import { Copy, RefreshCw } from "@lucide/svelte";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  import { notify } from "$lib/notifications.svelte";
  import { platform } from "$lib/platform";

  type Unit = "paragraphs" | "sentences" | "words";
  let { onBack }: { onBack: () => void } = $props();
  let amount = $state(4);
  let unit = $state<Unit>("paragraphs");
  let startWithLorem = $state(false);
  let asHtml = $state(false);
  let result = $state("");

  const words =
    "adipiscing aliquam amet ante arcu bibendum blandit commodo consequat consectetur convallis cursus dictum dignissim dolor donec dui egestas eget elit elementum enim erat eros est etiam eu facilisis faucibus felis fermentum finibus fringilla gravida habitant hendrerit imperdiet in interdum ipsum justo labore lacus laoreet lectus leo libero ligula lorem luctus magna malesuada massa mattis mauris maximus metus mi molestie montes morbi nam neque nisl non nulla nunc odio ornare pariatur pellentesque pharetra placerat porta posuere praesent pretium proin pulvinar purus quam quisque rutrum sapien scelerisque sed semper sit sodales sollicitudin suscipit tempor tincidunt turpis ullamcorper ultrices urna ut varius vehicula velit vitae vulputate".split(
      " ",
    );
  const intro = ["Lorem", "ipsum", "dolor", "sit", "amet"];
  const boundedAmount = $derived(
    Math.min(100, Math.max(1, Number(amount) || 1)),
  );

  function sentence(size: number) {
    const pieces = Array.from(
      { length: size },
      () => words[Math.floor(Math.random() * words.length)],
    );
    pieces[0] = pieces[0][0].toUpperCase() + pieces[0].slice(1);
    return `${pieces.join(" ")}.`;
  }
  function build() {
    const count = boundedAmount;
    let paragraphs: string[];
    if (unit === "paragraphs") {
      paragraphs = Array.from({ length: count }, (_, paragraph) => {
        const text = Array.from({ length: 5 }, () =>
          sentence(8 + Math.floor(Math.random() * 8)),
        );
        if (paragraph === 0 && startWithLorem)
          text[0] = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.";
        return text.join(" ");
      });
    } else if (unit === "sentences") {
      paragraphs = [
        Array.from({ length: count }, (_, index) =>
          index === 0 && startWithLorem
            ? "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            : sentence(8 + Math.floor(Math.random() * 8)),
        ).join(" "),
      ];
    } else {
      const generated = Array.from({ length: count }, (_, index) =>
        startWithLorem && index < intro.length
          ? intro[index]
          : words[Math.floor(Math.random() * words.length)],
      );
      paragraphs = [generated.join(" ") + "."];
    }
    return asHtml
      ? paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("\n")
      : paragraphs.join("\n\n");
  }
  function regenerate() {
    result = build();
  }
  async function copy() {
    try {
      await platform.copyText(result);
      notify("Lorem Ipsum copied to clipboard.");
    } catch {
      notify("Clipboard access is unavailable.", "error");
    }
  }
  regenerate();
</script>

<ToolPage
  title="Lorem Ipsum Generator"
  category="Generators"
  backLabel="Generators"
  {onBack}
  description="Generate placeholder copy in the amount and format your layout needs."
>
  <section class="lorem-card" aria-label="Lorem Ipsum settings and result">
    <div class="controls-heading">
      <div>
        <p class="section-kicker">CONTENT SETTINGS</p>
        <h3>Shape your placeholder text</h3>
      </div>
      <span class="local-badge">Generated locally</span>
    </div>
    <div class="control-row">
      <label class="amount-field"
        ><span>Amount</span><input
          type="number"
          min="1"
          max="100"
          bind:value={amount}
          onblur={() => {
            amount = boundedAmount;
            regenerate();
          }}
        /></label
      >
      <label class="unit-field"
        ><span>Unit</span><select bind:value={unit} onchange={regenerate}
          ><option value="paragraphs">Paragraphs</option><option
            value="sentences">Sentences</option
          ><option value="words">Words</option></select
        ></label
      >
    </div>
    <div class="options-row">
      <label class="check-option"
        ><input
          type="checkbox"
          bind:checked={startWithLorem}
          onchange={regenerate}
        /><span>Start with Lorem Ipsum</span></label
      >
      <label class="check-option"
        ><input
          type="checkbox"
          bind:checked={asHtml}
          onchange={regenerate}
        /><span>Format as HTML</span></label
      >
      <button class="btn btn-normal generate-button" onclick={regenerate}
        ><RefreshCw size={12} />Generate</button
      >
    </div>
    <div class="divider"></div>
    <div class="result-heading">
      <div>
        <p class="section-kicker">OUTPUT</p>
        <h3>Your generated text</h3>
      </div>
      <div class="result-actions">
        <span class="result-count">{boundedAmount} {unit}</span>
        <button class="btn btn-small" disabled={!result} onclick={copy}
          ><Copy size={12} />Copy</button
        >
      </div>
    </div>
    <textarea aria-label="Generated Lorem Ipsum" readonly value={result}
    ></textarea>
  </section>
</ToolPage>

<style>
  .lorem-card {
    padding: 22px;
    border: 1px solid var(--border);
    border-radius: calc(var(--radius) + 2px);
    background: var(--card);
  }
  .controls-heading,
  .result-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
  }
  .section-kicker {
    margin: 0 0 5px;
    color: var(--primary);
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.12em;
  }
  h3 {
    margin: 0;
    color: var(--foreground);
    font-size: 14px;
    font-weight: 620;
    letter-spacing: -0.02em;
  }
  .local-badge,
  .result-count {
    padding: 5px 9px;
    border: 1px solid var(--border);
    border-radius: 999px;
    color: var(--muted-foreground);
    font-size: 9px;
  }
  .control-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 190px;
    gap: 12px;
    margin-top: 22px;
  }
  .amount-field,
  .unit-field {
    display: flex;
    flex-direction: column;
    gap: 7px;
    color: var(--foreground);
    font-size: 10px;
    font-weight: 600;
  }
  input[type="number"],
  select {
    width: 100%;
    height: 38px;
    padding: 0 11px;
    border: 1px solid var(--border);
    border-radius: 8px;
    outline: none;
    background: var(--background);
    color: var(--foreground);
    font:
      12px ui-monospace,
      monospace;
  }
  select {
    font-size: 11px;
    cursor: pointer;
  }
  input:focus,
  select:focus,
  textarea:focus {
    border-color: color-mix(in oklch, var(--primary) 65%, var(--border));
    box-shadow: 0 0 0 2px color-mix(in oklch, var(--primary) 13%, transparent);
  }
  .options-row {
    display: flex;
    flex-wrap: wrap;
    gap: 22px;
    margin-top: 14px;
  }
  .check-option {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--foreground);
    font-size: 10px;
    cursor: pointer;
  }
  .check-option input {
    width: 15px;
    height: 15px;
    margin: 0;
    accent-color: var(--primary);
  }
  .divider {
    height: 1px;
    margin: 19px 0 16px;
    background: var(--border);
  }
  .result-heading {
    margin-bottom: 9px;
  }
  .result-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .generate-button {
    margin-left: auto;
    white-space: nowrap;
  }
  .result-count {
    font-size: 9px;
  }
  textarea {
    display: block;
    width: 100%;
    min-height: 210px;
    resize: vertical;
    padding: 12px;
    border: 1px solid var(--border);
    border-radius: 8px;
    outline: none;
    background: color-mix(in oklch, var(--background) 75%, var(--muted));
    color: var(--foreground);
    font:
      11px/1.65 ui-monospace,
      SFMono-Regular,
      Menlo,
      monospace;
  }
  .action-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: 12px;
  }
  @media (max-width: 600px) {
    .lorem-card {
      padding: 15px;
    }
    .control-row {
      grid-template-columns: minmax(0, 1fr) 135px;
    }
    .controls-heading {
      align-items: flex-start;
    }
    .local-badge {
      white-space: nowrap;
    }
  }
</style>
