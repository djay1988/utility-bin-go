<script lang="ts">
  import type { HTMLButtonAttributes } from "svelte/elements";
  import type { Snippet } from "svelte";
  import { cn } from "$lib/utils";
  type Props = HTMLButtonAttributes & { variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"; size?: "default" | "sm" | "lg" | "icon"; children?: Snippet };
  let { class: className, variant = "default", size = "default", children, ...rest }: Props = $props();
  const variants = { default: "bg-primary text-primary-foreground hover:opacity-90", destructive: "bg-destructive text-white hover:opacity-90", outline: "border border-input bg-background hover:bg-accent", secondary: "bg-secondary text-secondary-foreground hover:bg-accent", ghost: "hover:bg-accent", link: "text-primary underline-offset-4 hover:underline" };
  const sizes = { default: "h-9 px-4 py-2", sm: "h-8 rounded-md px-3 text-xs", lg: "h-10 rounded-md px-6", icon: "size-9" };
</script>
<button class={cn("inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50", variants[variant], sizes[size], className)} {...rest}>{#if children}{@render children()}{/if}</button>
