<script lang="ts">
  import {
    ArrowDownToLine,
    Binary,
    Braces,
    ChevronDown,
    CircleQuestionMark,
    Gauge,
    Globe2,
    Image,
    MonitorUp,
    PanelLeftClose,
    PanelLeftOpen,
    Search,
    Settings2,
    Sparkles,
    Workflow,
    Zap,
  } from "@lucide/svelte";
  import type { ToolId } from "$lib/platform";
  import NotificationHost from "$lib/components/notifications/NotificationHost.svelte";
  type PageId = ToolId | "overview" | "settings";
  let {
    activeTool,
    pageKey,
    onNavigate,
    pageTitle,
    breadcrumbParent,
    children,
  }: {
    activeTool: PageId;
    pageKey: string;
    onNavigate: (id: PageId) => void;
    pageTitle: string;
    breadcrumbParent?: { label: string; id: ToolId };
    children: import("svelte").Snippet;
  } = $props();
  let collapsed = $state(false);
  let contentScroll: HTMLDivElement;

  $effect(() => {
    pageKey;
    if (contentScroll) contentScroll.scrollTop = 0;
  });
  const groups = [
    {
      label: "Data & Text",
      items: [
        { id: "converters", label: "Converters", icon: Workflow },
        { id: "generators", label: "Generators", icon: Sparkles },
        { id: "crypto", label: "Base64 & Crypto", icon: Binary },
        { id: "json-tools", label: "JSON Tools", icon: Braces },
      ],
    },
    {
      label: "Network",
      items: [
        { id: "speed-test", label: "Speed Test", icon: Gauge },
        { id: "api-client", label: "API Client", icon: Globe2 },
      ],
    },
    {
      label: "Media",
      items: [
        { id: "screen-capture", label: "Screen Capture", icon: MonitorUp },
        { id: "image-compressor", label: "Image Compressor", icon: Image },
      ],
    },
  ] as const;
</script>

<div class:collapsed class="app-shell">
  <aside class="sidebar">
    <div class="brand-row">
      <button
        class="brand"
        aria-label="Go to home"
        onclick={() => onNavigate("overview")}
      >
        <span class="brand-icon"><Zap size={17} fill="currentColor" /></span>
        {#if !collapsed}
          <span class="brand-name">DevToolbox</span>
          <span class="brand-dot">.</span>
        {/if}
      </button>
      <button
        class="icon-button collapse-toggle"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        onclick={() => (collapsed = !collapsed)}
      >
        {#if collapsed}<PanelLeftOpen size={17} />{:else}<PanelLeftClose
            size={17}
          />{/if}
      </button>
    </div>
    {#if !collapsed}
      <button class="search-button">
        <Search size={15} /><span>Search tools...</span><kbd>⌘ K</kbd>
      </button>
    {:else}
      <button class="icon-button collapsed-search" aria-label="Search tools">
        <Search size={17} />
      </button>
    {/if}
    <nav aria-label="Tool navigation">
      {#each groups as group}
        <div class="nav-group">
          {#if !collapsed}<p class="group-label">{group.label}</p>{/if}
          {#each group.items as item}
            {@const Icon = item.icon}
            <button
              class:active={activeTool === item.id}
              class="nav-item"
              title={collapsed ? item.label : undefined}
              aria-current={activeTool === item.id ? "page" : undefined}
              onclick={() => onNavigate(item.id)}
            >
              <Icon size={17} strokeWidth={1.8} /><span class="nav-label">
                {item.label}
              </span>
            </button>
          {/each}
        </div>
      {/each}
    </nav>
    <div class="sidebar-bottom">
      <div class="plan-card">
        {#if !collapsed}<span class="plan-icon"><Sparkles size={15} /></span>
          <div class="plan-copy">
            <strong>Built for makers</strong><span>
              Small tools. Big focus.
            </span>
          </div>
          <ChevronDown size={14} />{:else}<Sparkles size={17} />{/if}
      </div>
      <button
        class:active={activeTool === "settings"}
        class="nav-item settings-item"
        aria-current={activeTool === "settings" ? "page" : undefined}
        onclick={() => onNavigate("settings")}
      >
        <Settings2 size={17} strokeWidth={1.8} /><span class="nav-label">
          Settings
        </span>
      </button>
    </div>
  </aside>

  <main class="main-area">
    <header class="topbar">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <button
          class="crumb-link crumb-muted"
          onclick={() => onNavigate("overview")}
        >
          Workspace
        </button>
        {#if breadcrumbParent}
          <span class="crumb-slash">/</span>
          <button
            class="crumb-link"
            onclick={() => onNavigate(breadcrumbParent.id)}
          >
            {breadcrumbParent.label}
          </button>
        {/if}
        <span class="crumb-slash">/</span>
        <span class="breadcrumb-current" aria-current="page">{pageTitle}</span>
      </nav>
      <div class="topbar-actions">
        <span class="runtime-status"><i></i>Desktop app</span><button
          class="help-button"
        >
          <CircleQuestionMark size={16} /><span>Help</span>
        </button>
        <div class="avatar"></div>
        <div class="avatar">D</div>
      </div>
    </header>
    <div class="content-scroll" bind:this={contentScroll}>{@render children()}</div>
    <footer class="statusbar">
      <span><i class="status-dot"></i>All systems ready</span><span>
        <ArrowDownToLine size={13} />DevToolbox
        <span class="version">v0.1.0</span>
      </span>
    </footer>
  </main>
</div>
<NotificationHost />

<style>
  .app-shell {
    --sidebar-width: 254px;
    display: grid;
    grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
    width: 100%;
    height: 100vh;
    min-height: 600px;
    overflow: hidden;
    background: var(--background);
    transition: grid-template-columns 0.2s ease;
  }
  .app-shell.collapsed {
    --sidebar-width: 72px;
  }
  .sidebar {
    display: flex;
    flex-direction: column;
    min-width: 0;
    padding: 18px 12px 12px;
    border-right: 1px solid var(--border);
    background: var(--background);
  }
  .brand-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 38px;
    margin: 0 3px 21px;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    padding: 0;
    border: 0;
    background: none;
    color: var(--foreground);
    cursor: pointer;
  }
  .brand-icon {
    display: grid;
    width: 30px;
    height: 30px;
    flex: 0 0 auto;
    place-items: center;
    border-radius: 9px;
    background: var(--primary);
    color: var(--primary-foreground);
  }
  .brand-name {
    font-size: 14px;
    font-weight: 680;
    letter-spacing: -0.025em;
    white-space: nowrap;
  }
  .brand-dot {
    color: var(--primary);
  }
  .icon-button {
    display: grid;
    width: 30px;
    height: 30px;
    flex: 0 0 auto;
    place-items: center;
    border: 0;
    border-radius: 7px;
    background: transparent;
    color: var(--muted-foreground);
    cursor: pointer;
  }
  .icon-button:hover,
  .help-button:hover {
    background: var(--accent);
    color: var(--foreground);
  }
  .search-button {
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    height: 36px;
    margin: 0 0 20px;
    padding: 0 10px;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: var(--card);
    color: var(--muted-foreground);
    font-size: 12px;
    text-align: left;
    cursor: pointer;
  }
  .search-button kbd {
    margin-left: auto;
    padding: 2px 4px;
    border: 1px solid var(--border);
    border-radius: 4px;
    font: 10px inherit;
  }
  .collapsed-search {
    align-self: center;
    margin: 0 0 20px;
    border: 1px solid var(--border);
  }
  nav {
    flex: 1;
    overflow: auto;
  }
  .nav-group {
    margin-bottom: 21px;
  }
  .group-label {
    margin: 0 8px 8px;
    color: #737b88;
    font-size: 10px;
    font-weight: 650;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
  .nav-item {
    display: flex;
    align-items: center;
    gap: 11px;
    width: 100%;
    height: 36px;
    margin: 2px 0;
    padding: 0 10px;
    border: 0;
    border-radius: 7px;
    background: transparent;
    color: var(--muted-foreground);
    font-size: 12px;
    text-align: left;
    white-space: nowrap;
    cursor: pointer;
    transition:
      background 0.15s,
      color 0.15s;
  }
  .nav-item:hover {
    background: var(--accent);
    color: var(--foreground);
  }
  .nav-item.active {
    background: color-mix(in oklch, var(--primary) 13%, transparent);
    color: var(--primary);
    font-weight: 600;
  }
  .collapsed .nav-item {
    justify-content: center;
    padding: 0;
  }
  .collapsed .nav-label {
    display: none;
  }
  .collapsed .group-label,
  .collapsed .brand-name,
  .collapsed .collapse-toggle {
    display: none;
  }
  .collapsed .brand-row {
    justify-content: center;
  }
  .collapsed .nav-group {
    margin-bottom: 18px;
  }
  .collapsed .plan-card {
    justify-content: center;
  }
  .sidebar-bottom {
    padding-top: 12px;
    border-top: 1px solid var(--border);
  }
  .plan-card {
    display: flex;
    align-items: center;
    gap: 9px;
    min-height: 54px;
    margin-bottom: 8px;
    padding: 8px;
    border: 1px solid var(--border);
    border-radius: 9px;
    background: var(--card);
    color: var(--muted-foreground);
  }
  .plan-icon {
    display: grid;
    width: 28px;
    height: 28px;
    flex: 0 0 auto;
    place-items: center;
    border-radius: 7px;
    background: color-mix(in oklch, var(--primary) 12%, transparent);
    color: var(--primary);
  }
  .plan-copy {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 3px;
    white-space: nowrap;
  }
  .plan-copy strong {
    color: var(--foreground);
    font-size: 10px;
    font-weight: 600;
  }
  .plan-copy span {
    font-size: 9px;
  }
  .settings-item {
    margin: 3px 0 0;
  }
  .main-area {
    display: flex;
    min-width: 0;
    flex-direction: column;
    overflow: hidden;
  }
  .topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 57px;
    flex: 0 0 auto;
    padding: 0 25px;
    border-bottom: 1px solid var(--border);
    background: color-mix(in oklch, var(--background) 92%, transparent);
  }
  .breadcrumb {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 11px;
    font-weight: 550;
  }
  .crumb-link {
    padding: 3px 0;
    border: 0;
    background: transparent;
    color: var(--foreground);
    font: inherit;
    cursor: pointer;
  }
  .crumb-link:hover {
    color: var(--primary);
  }
  .breadcrumb-current {
    color: var(--foreground);
  }
  .crumb-muted,
  .crumb-slash {
    color: var(--muted-foreground);
  }
  .topbar-actions {
    display: flex;
    align-items: center;
    gap: 17px;
  }
  .runtime-status {
    display: flex;
    align-items: center;
    gap: 7px;
    color: var(--muted-foreground);
    font-size: 10px;
  }
  .runtime-status i,
  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--primary);
    box-shadow: 0 0 10px color-mix(in oklch, var(--primary) 55%, transparent);
  }
  .help-button {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 7px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--muted-foreground);
    font-size: 11px;
    cursor: pointer;
  }
  .avatar {
    display: grid;
    width: 26px;
    height: 26px;
    place-items: center;
    border: 1px solid color-mix(in oklch, var(--primary) 28%, transparent);
    border-radius: 50%;
    background: color-mix(in oklch, var(--primary) 12%, transparent);
    color: var(--primary);
    font-size: 10px;
    font-weight: 700;
  }
  .content-scroll {
    flex: 1;
    overflow: auto;
  }
  .statusbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 28px;
    flex: 0 0 auto;
    padding: 0 14px;
    border-top: 1px solid var(--border);
    color: var(--muted-foreground);
    font-size: 9px;
  }
  .statusbar > span {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .version {
    color: #7b818c;
  }
  @media (max-width: 720px) {
    .app-shell {
      --sidebar-width: 62px;
    }
    .sidebar {
      padding: 14px 7px;
    }
    .brand-row {
      justify-content: center;
      margin: 0 0 19px;
    }
    .brand-name,
    .collapse-toggle,
    .search-button,
    .group-label,
    .nav-label,
    .plan-copy {
      display: none;
    }
    .collapsed-search {
      display: grid !important;
    }
    .nav-item {
      justify-content: center;
      padding: 0;
    }
    .plan-card {
      justify-content: center;
      min-height: 42px;
      padding: 7px;
    }
    .topbar {
      padding: 0 14px;
    }
    .topbar-actions {
      gap: 10px;
    }
    .runtime-status {
      font-size: 0;
    }
    .runtime-status i {
      width: 7px;
      height: 7px;
    }
    .help-button span {
      display: none;
    }
  }
</style>
