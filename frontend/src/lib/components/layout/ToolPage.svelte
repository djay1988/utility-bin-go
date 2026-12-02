<script lang="ts">
  import { ArrowLeft, ArrowUpRight, Construction } from "@lucide/svelte";
  let {
    title,
    description,
    category,
    backLabel,
    onBack,
    children,
  }: {
    title: string;
    description: string;
    category: string;
    backLabel?: string;
    onBack?: () => void;
    children?: import("svelte").Snippet;
  } = $props();
</script>

<section class="tool-page">
  <div class="page-heading">
    <div class="heading-main">
      <div>
          <p class="eyebrow">{category}</p>
          <div class="title-row">
            {#if backLabel && onBack}
              <button class="back-button" aria-label={`Back to ${backLabel}`} title={`Back to ${backLabel}`} onclick={onBack}><ArrowLeft size={16} /></button>
            {/if}
            <h2>{title}</h2>
          </div>
        <p class="page-description">{description}</p>
      </div>
    </div>
    <div class="shortcut">
      <span>⌘</span><span>K</span><ArrowUpRight size={14} />
    </div>
  </div>
  {#if children}{@render children()}{:else}<div class="coming-soon">
      <div class="coming-icon"><Construction size={20} /></div>
      <div>
        <h2>Tool workspace</h2>
        <p>
          This workspace is ready for the {title.toLowerCase()} controls in Phase
          3.
        </p>
      </div>
      <span class="phase-tag">UI foundation</span>
    </div>{/if}
</section>

<style>
  .tool-page {
    width: min(100%, 1120px);
    margin: 0 auto;
    padding: clamp(18px, 3vh, 30px) clamp(22px, 4vw, 56px) 32px;
  }
  .page-heading {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 20px;
  }
  .heading-main {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  .title-row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 3px 0 2px;
  }
  .back-button {
    display: inline-grid;
    width: 28px;
    height: 28px;
    place-items: center;
    padding: 0;
    border: 1px solid var(--border);
    border-radius: 7px;
    background: var(--card);
    color: var(--muted-foreground);
    font: inherit;
    font-size: 0;
    cursor: pointer;
  }
  .back-button:hover {
    color: var(--primary);
    border-color: var(--primary);
    background: color-mix(in oklch, var(--primary) 8%, var(--card));
  }
  .eyebrow {
    margin: 0;
    color: var(--primary);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }
  h2 {
    margin: 0;
    font-size: clamp(23px, 2.5vw, 30px);
    font-weight: 650;
    letter-spacing: -0.045em;
  }
  .page-description {
    max-width: 650px;
    margin: 0;
    color: var(--muted-foreground);
    font-size: 12px;
    line-height: 1.5;
  }
  .shortcut {
    display: flex;
    align-items: center;
    gap: 5px;
    color: var(--muted-foreground);
    font-size: 12px;
  }
  .shortcut span {
    display: inline-grid;
    width: 22px;
    height: 22px;
    place-items: center;
    border: 1px solid var(--border);
    border-radius: 5px;
    background: var(--card);
  }
  .coming-soon {
    display: flex;
    align-items: center;
    gap: 16px;
    min-height: 114px;
    padding: 22px;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: color-mix(in oklch, var(--card) 82%, transparent);
  }
  .coming-icon {
    display: grid;
    width: 42px;
    height: 42px;
    flex: 0 0 auto;
    place-items: center;
    border: 1px solid color-mix(in oklch, var(--primary) 22%, transparent);
    border-radius: 11px;
    background: color-mix(in oklch, var(--primary) 9%, transparent);
    color: var(--primary);
  }
  .coming-soon h2 {
    margin: 0 0 5px;
    font-size: 14px;
    font-weight: 600;
  }
  .coming-soon p {
    margin: 0;
    color: var(--muted-foreground);
    font-size: 13px;
    line-height: 1.55;
  }
  .phase-tag {
    margin-left: auto;
    padding: 6px 9px;
    border: 1px solid var(--border);
    border-radius: 999px;
    color: var(--muted-foreground);
    font-size: 10px;
    white-space: nowrap;
  }
  @media (max-width: 620px) {
    .tool-page {
      padding: 30px 20px;
    }
    .shortcut,
    .phase-tag {
      display: none;
    }
    .coming-soon {
      align-items: flex-start;
    }
  }
</style>
