<script lang="ts">
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  let { onNavigate }: { onNavigate: (id: string) => void } = $props();
</script>
<ToolPage title="Your developer toolbox" category="Workspace" description="A tidy collection of everyday utilities, all in one place.">
<section class="welcome-card"><span class="mark">✳</span><div><p class="kicker">WELCOME TO DEVTOOLBOX</p><h2>Less busywork.<br /><span>More building.</span></h2><p class="description">Pick a tool from the sidebar to get started. Your everyday developer utilities are just a click away.</p></div></section>
</ToolPage>
<style>.welcome-card{display:flex;min-height:240px;align-items:center;gap:26px;padding:34px;border:1px solid color-mix(in oklch,var(--primary) 20%,var(--border));border-radius:var(--radius);background:var(--card)}.mark{color:var(--primary);font-size:23px}.kicker{margin:12px 0 9px;color:var(--primary);font-size:9px;font-weight:700;letter-spacing:.14em}.welcome-card h2{margin:0;font-size:clamp(28px,3vw,38px);font-weight:650;letter-spacing:-.055em;line-height:1.12}.welcome-card h2 span{color:var(--muted-foreground)}.description{max-width:350px;margin:13px 0 0;color:var(--muted-foreground);font-size:11px;line-height:1.7}</style>
