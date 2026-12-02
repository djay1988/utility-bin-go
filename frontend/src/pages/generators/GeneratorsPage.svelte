<script lang="ts">
  import { FileText, KeyRound, Sparkles } from "@lucide/svelte";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  let {
    onNavigate,
  }: {
    onNavigate: (
      id: "uuid-generator" | "password-generator" | "lorem-ipsum-generator",
    ) => void;
  } = $props();
  const generators = [
    {
      id: "uuid-generator",
      title: "UUID Generator",
      description: "Create random or time ordered UUIDs in v4 or v7 format.",
      icon: Sparkles,
    },
    {
      id: "password-generator",
      title: "Password Generator",
      description:
        "Create strong passwords with length and character controls.",
      icon: KeyRound,
    },
    {
      id: "lorem-ipsum-generator",
      title: "Lorem Ipsum",
      description:
        "Generate placeholder words, sentences, or paragraphs for layouts.",
      icon: FileText,
    },
  ] as const;
</script>

<ToolPage
  title="Generators"
  category="Data & Text"
  description="Create identifiers and secure random values with a clean, focused workflow."
>
  <div class="generator-grid">
    {#each generators as generator}
      {@const Icon = generator.icon}
      <button class="generator-option" onclick={() => onNavigate(generator.id)}>
        <span class="generator-icon"><Icon size={18} /></span>
        <strong>{generator.title}</strong><span>{generator.description}</span>
      </button>
    {/each}
  </div>
</ToolPage>

<style>
  .generator-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
    gap: 12px;
  }
  .generator-option {
    display: flex;
    min-height: 142px;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    padding: 17px;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--card);
    color: var(--foreground);
    text-align: left;
    cursor: pointer;
    transition:
      border-color 0.15s,
      background 0.15s,
      transform 0.15s;
  }
  .generator-option:hover {
    transform: translateY(-1px);
    border-color: color-mix(in oklch, var(--primary) 50%, var(--border));
    background: color-mix(in oklch, var(--primary) 3%, var(--card));
  }
  .generator-icon {
    display: grid;
    width: 34px;
    height: 34px;
    place-items: center;
    border: 1px solid color-mix(in oklch, var(--primary) 24%, var(--border));
    border-radius: 9px;
    background: color-mix(in oklch, var(--primary) 8%, var(--background));
    color: var(--primary);
  }
  .generator-option strong {
    font-size: 12px;
    font-weight: 620;
  }
  .generator-option > span:last-child {
    color: var(--muted-foreground);
    font-size: 10px;
    line-height: 1.5;
  }
</style>
