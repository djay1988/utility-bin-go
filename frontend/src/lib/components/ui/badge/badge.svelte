<script lang="ts">
  import type { Snippet } from "svelte";
  import { cn } from "$lib/utils";
  let { class: className, variant = "default", children }: { class?: string; variant?: "default" | "secondary" | "destructive" | "outline"; children?: Snippet } = $props();
  const variants = { default: "border-transparent bg-primary text-primary-foreground", secondary: "border-transparent bg-secondary text-secondary-foreground", destructive: "border-transparent bg-destructive text-white", outline: "text-foreground" };
</script>
<span class={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors", variants[variant], className)}>{#if children}{@render children()}{/if}</span>
