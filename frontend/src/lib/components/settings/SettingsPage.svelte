<script lang="ts">
  import {
    Accessibility,
    Check,
    Monitor,
    Moon,
    Palette,
    RotateCcw,
    SlidersHorizontal,
    Sun,
  } from "@lucide/svelte";
  import Switch from "$lib/components/ui/switch/switch.svelte";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  import {
    ACCENT_PRESETS,
    RADIUS_PRESETS,
    type UserPreferences,
  } from "$lib/preferences";

  let {
    preferences,
    onChange,
    onReset,
  }: {
    preferences: UserPreferences;
    onChange: <Key extends keyof UserPreferences>(
      key: Key,
      value: UserPreferences[Key],
    ) => void;
    onReset: () => void;
  } = $props();

  const appearances = [
    {
      id: "system",
      label: "System",
      icon: Monitor,
      description: "Follow your device",
    },
    { id: "light", label: "Light", icon: Sun, description: "Bright surfaces" },
    { id: "dark", label: "Dark", icon: Moon, description: "Easy on the eyes" },
  ] as const;
</script>

<ToolPage
  title="Settings"
  category="Preferences"
  description="Make the workspace feel right for you. Your choices are saved on this device."
>
  <div class="settings-layout">
    <section
      class="setting-card appearance-card"
      aria-labelledby="appearance-title"
    >
      <div class="setting-heading">
        <span class="setting-icon"><Sun size={17} /></span>
        <div>
          <h2 id="appearance-title">Appearance</h2>
          <p>Choose how DevToolbox looks throughout the day.</p>
        </div>
      </div>
      <div class="appearance-options" role="group" aria-label="Color theme">
        {#each appearances as option}
          {@const Icon = option.icon}
          <button
            class:chosen={preferences.appearance === option.id}
            class="appearance-option"
            aria-pressed={preferences.appearance === option.id}
            onclick={() => onChange("appearance", option.id)}
          >
            <span class="appearance-option-icon">
              <Icon size={16} />
            </span><strong>{option.label}</strong><span>
              {option.description}
            </span>
            {#if preferences.appearance === option.id}<Check
                class="selected-check"
                size={14}
              />{/if}
          </button>
        {/each}
      </div>
    </section>

    <section class="setting-card radius-card" aria-labelledby="radius-title">
      <div class="setting-heading">
        <span class="setting-icon"><SlidersHorizontal size={17} /></span>
        <div>
          <h2 id="radius-title">Border radius</h2>
          <p>Set the shape of cards, buttons, and controls.</p>
        </div>
      </div>
      <div
        class="radius-options"
        role="group"
        aria-label="Border radius preset"
      >
        {#each RADIUS_PRESETS as preset}
          <button
            class:chosen={preferences.radius === preset.id}
            class="radius-option"
            aria-pressed={preferences.radius === preset.id}
            onclick={() => onChange("radius", preset.id)}
          >
            <span
              class="radius-sample"
              style={`--sample-radius: ${preset.value}`}
            >
              <span></span>
            </span>
            <strong>{preset.label}</strong><small>{preset.note}</small>
          </button>
        {/each}
      </div>
    </section>

    <section class="setting-card accent-card" aria-labelledby="accent-title">
      <div class="setting-heading">
        <span class="setting-icon"><Palette size={17} /></span>
        <div>
          <h2 id="accent-title">Main color</h2>
          <p>Pick an accent for highlights, active tools, and progress.</p>
        </div>
      </div>
      <div class="accent-options" role="group" aria-label="Main app color">
        {#each ACCENT_PRESETS as preset}
          <button
            class:chosen={preferences.accent === preset.id}
            class="accent-option"
            aria-pressed={preferences.accent === preset.id}
            aria-label={`${preset.label} accent`}
            onclick={() => onChange("accent", preset.id)}
          >
            <span class="accent-swatch" style={`--swatch: ${preset.value}`}>
              {#if preferences.accent === preset.id}<Check size={17} />{/if}
            </span>
            <span>{preset.label}</span>
          </button>
        {/each}
      </div>
    </section>

    <section class="setting-card comfort-card" aria-labelledby="comfort-title">
      <div class="setting-heading">
        <span class="setting-icon"><Accessibility size={17} /></span>
        <div>
          <h2 id="comfort-title">Comfort & accessibility</h2>
          <p>A couple of small options for a calmer workspace.</p>
        </div>
      </div>
      <div class="toggle-row">
        <div>
          <strong>Compact spacing</strong>
          <p>Fit more tools and content on screen.</p>
        </div>
        <Switch
          checked={preferences.compactMode}
          onchange={(value) => onChange("compactMode", value)}
          aria-label="Compact spacing"
        />
      </div>
      <div class="toggle-divider"></div>
      <div class="toggle-row">
        <div>
          <strong>Reduce motion</strong>
          <p>Limit interface transitions and movement.</p>
        </div>
        <Switch
          checked={preferences.reduceMotion}
          onchange={(value) => onChange("reduceMotion", value)}
          aria-label="Reduce motion"
        />
      </div>
    </section>
  </div>

  <div class="settings-footer">
    <span>Preferences are stored locally on this device.</span>
    <button class="reset-button" onclick={onReset}>
      <RotateCcw size={14} />Reset to defaults
    </button>
  </div>
</ToolPage>

<style>
  .settings-layout {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }
  .setting-card {
    min-width: 0;
    padding: 20px;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--card);
  }
  .setting-heading {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 20px;
  }
  .setting-icon {
    display: grid;
    width: 34px;
    height: 34px;
    flex: 0 0 auto;
    place-items: center;
    border: 1px solid color-mix(in oklch, var(--primary) 18%, var(--border));
    border-radius: calc(var(--radius) - 3px);
    background: color-mix(in oklch, var(--primary) 8%, var(--card));
    color: var(--primary);
  }
  .setting-heading h2 {
    margin: 1px 0 5px;
    font-size: 13px;
    font-weight: 630;
    letter-spacing: -0.015em;
  }
  .setting-heading p,
  .toggle-row p {
    margin: 0;
    color: var(--muted-foreground);
    font-size: 10px;
    line-height: 1.5;
  }
  .appearance-options {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .appearance-option {
    position: relative;
    display: flex;
    min-height: 92px;
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
    padding: 11px;
    border: 1px solid var(--border);
    border-radius: calc(var(--radius) - 2px);
    background: var(--background);
    color: var(--foreground);
    text-align: left;
    cursor: pointer;
  }
  .appearance-option:hover,
  .radius-option:hover,
  .accent-option:hover {
    border-color: color-mix(in oklch, var(--primary) 48%, var(--border));
  }
  .appearance-option.chosen,
  .radius-option.chosen {
    border-color: color-mix(in oklch, var(--primary) 68%, var(--border));
    background: color-mix(in oklch, var(--primary) 7%, var(--background));
  }
  .appearance-option-icon {
    color: var(--primary);
  }
  .appearance-option strong {
    font-size: 10px;
    font-weight: 620;
  }
  .appearance-option > span:nth-of-type(2) {
    color: var(--muted-foreground);
    font-size: 9px;
  }
  /* .selected-check {
    position: absolute;
    top: 10px;
    right: 9px;
    color: var(--primary);
  } */
  .radius-options {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 8px;
  }
  .radius-option {
    display: flex;
    min-width: 0;
    flex-direction: column;
    align-items: center;
    gap: 7px;
    padding: 10px 4px 8px;
    border: 1px solid var(--border);
    border-radius: calc(var(--radius) - 2px);
    background: var(--background);
    color: var(--foreground);
    cursor: pointer;
  }
  .radius-sample {
    display: grid;
    width: 38px;
    height: 27px;
    place-items: center;
    border: 1px solid color-mix(in oklch, var(--primary) 35%, var(--border));
    border-radius: var(--sample-radius);
    background: color-mix(in oklch, var(--primary) 9%, var(--card));
  }
  .radius-sample span {
    width: 17px;
    height: 2px;
    border-radius: 2px;
    background: var(--primary);
  }
  .radius-option strong {
    font-size: 9px;
    font-weight: 600;
  }
  .radius-option small {
    color: var(--muted-foreground);
    font-size: 8px;
    text-align: center;
    white-space: nowrap;
  }
  .accent-options {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
  .accent-option {
    display: flex;
    min-width: 54px;
    flex-direction: column;
    align-items: center;
    gap: 7px;
    padding: 8px 6px;
    border: 1px solid transparent;
    border-radius: calc(var(--radius) - 2px);
    background: transparent;
    color: var(--muted-foreground);
    font-size: 9px;
    cursor: pointer;
  }
  .accent-option.chosen {
    color: var(--foreground);
  }
  .accent-swatch {
    display: grid;
    width: 30px;
    height: 30px;
    place-items: center;
    border: 2px solid color-mix(in oklch, var(--swatch) 70%, white);
    border-radius: 50%;
    background: var(--swatch);
    color: oklch(0.16 0.02 260);
    box-shadow: 0 0 0 3px color-mix(in oklch, var(--swatch) 14%, transparent);
  }
  .toggle-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    padding: 4px 0;
  }
  .toggle-row strong {
    display: block;
    margin-bottom: 4px;
    font-size: 10px;
    font-weight: 610;
  }
  .toggle-divider {
    height: 1px;
    margin: 12px 0;
    background: var(--border);
  }
  .settings-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-top: 16px;
    color: var(--muted-foreground);
    font-size: 9px;
  }
  .reset-button {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 7px 10px;
    border: 1px solid var(--border);
    border-radius: calc(var(--radius) - 3px);
    background: transparent;
    color: var(--foreground);
    font-size: 10px;
    cursor: pointer;
  }
  .reset-button:hover {
    background: var(--accent);
  }
  @media (max-width: 900px) {
    .settings-layout {
      grid-template-columns: 1fr;
    }
  }
  @media (max-width: 460px) {
    .setting-card {
      padding: 15px;
    }
    .radius-options {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 6px;
    }
    .radius-option small {
      font-size: 7px;
    }
    .settings-footer {
      align-items: flex-start;
      flex-direction: column;
    }
  }
</style>
