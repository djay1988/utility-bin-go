<script lang="ts">
  import { Clock3, Dices, FileText, Image, KeyRound, Link2, Palette, Paintbrush, QrCode, Sparkles } from "@lucide/svelte";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  let {
    onNavigate,
  }: {
    onNavigate: (
      id:
        | "generators/uuid-generator"
        | "generators/password-generator"
        | "generators/lorem-ipsum-generator"
        | "generators/qr-code"
        | "generators/timestamp"
        | "generators/random-data"
        | "generators/color-palette"
        | "generators/slug"
        | "generators/placeholder-image"
        | "generators/css-gradient",
    ) => void;
  } = $props();
  const generators = [
    {
      id: "generators/uuid-generator",
      title: "UUID Generator",
      description: "Create random or time ordered UUIDs in v4 or v7 format.",
      icon: Sparkles,
    },
    {
      id: "generators/password-generator",
      title: "Random String Generator",
      description: "Create random strings with length and character controls.",
      icon: KeyRound,
    },
    {
      id: "generators/lorem-ipsum-generator",
      title: "Lorem Ipsum",
      description:
        "Generate placeholder words, sentences, or paragraphs for layouts.",
      icon: FileText,
    },
    {
      id: "generators/qr-code",
      title: "QR Code Generator",
      description: "Make a downloadable QR code from text, a URL, or contact details.",
      icon: QrCode,
    },
    {
      id: "generators/timestamp",
      title: "Timestamp Generator",
      description: "Create Unix timestamps and convert dates in seconds or milliseconds.",
      icon: Clock3,
    },
    {
      id: "generators/random-data",
      title: "Random Data Generator",
      description: "Generate sample names, emails, and numbers for testing.",
      icon: Dices,
    },
    {
      id: "generators/color-palette",
      title: "Color Palette Generator",
      description: "Create a palette from a base color and copy HEX, RGB, or HSL values.",
      icon: Palette,
    },
    {
      id: "generators/slug",
      title: "Slug Generator",
      description: "Turn a title into a URL-friendly slug with a chosen separator.",
      icon: Link2,
    },
    {
      id: "generators/placeholder-image",
      title: "Placeholder Image Generator",
      description: "Create labeled images with custom dimensions and colors.",
      icon: Image,
    },
    {
      id: "generators/css-gradient",
      title: "CSS Gradient Generator",
      description: "Create linear and radial gradients and copy the CSS.",
      icon: Paintbrush,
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
