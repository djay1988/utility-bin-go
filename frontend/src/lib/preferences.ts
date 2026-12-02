export type AppearanceMode = "system" | "light" | "dark";
export type RadiusPreset = "square" | "tight" | "balanced" | "soft" | "round";
export type AccentPreset = "mint" | "blue" | "violet" | "amber" | "rose";

export interface UserPreferences {
  appearance: AppearanceMode;
  radius: RadiusPreset;
  accent: AccentPreset;
  compactMode: boolean;
  reduceMotion: boolean;
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  appearance: "dark",
  radius: "soft",
  accent: "mint",
  compactMode: false,
  reduceMotion: false,
};

export const RADIUS_PRESETS = [
  { id: "square", label: "Square", value: "0px", note: "No rounded corners" },
  { id: "tight", label: "Sharp", value: "0.35rem", note: "Crisp corners" },
  { id: "balanced", label: "Balanced", value: "0.625rem", note: "A little softness" },
  { id: "soft", label: "Soft", value: "0.875rem", note: "The current look" },
  { id: "round", label: "Rounded", value: "1.125rem", note: "Extra friendly" },
] as const;

export const ACCENT_PRESETS = [
  { id: "mint", label: "Mint", value: "oklch(0.74 0.14 170)" },
  { id: "blue", label: "Blue", value: "oklch(0.72 0.15 246)" },
  { id: "violet", label: "Violet", value: "oklch(0.71 0.16 294)" },
  { id: "amber", label: "Amber", value: "oklch(0.79 0.15 80)" },
  { id: "rose", label: "Rose", value: "oklch(0.71 0.16 20)" },
] as const;

const STORAGE_KEY = "devtoolbox.preferences";
const appearances: AppearanceMode[] = ["system", "light", "dark"];
const radii: RadiusPreset[] = ["square", "tight", "balanced", "soft", "round"];
const accents: AccentPreset[] = ["mint", "blue", "violet", "amber", "rose"];

export function readPreferences(): UserPreferences {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return { ...DEFAULT_PREFERENCES };
    const value = JSON.parse(stored) as Partial<UserPreferences>;
    return {
      appearance: appearances.includes(value.appearance as AppearanceMode) ? value.appearance as AppearanceMode : DEFAULT_PREFERENCES.appearance,
      radius: radii.includes(value.radius as RadiusPreset) ? value.radius as RadiusPreset : DEFAULT_PREFERENCES.radius,
      accent: accents.includes(value.accent as AccentPreset) ? value.accent as AccentPreset : DEFAULT_PREFERENCES.accent,
      compactMode: typeof value.compactMode === "boolean" ? value.compactMode : DEFAULT_PREFERENCES.compactMode,
      reduceMotion: typeof value.reduceMotion === "boolean" ? value.reduceMotion : DEFAULT_PREFERENCES.reduceMotion,
    };
  } catch {
    return { ...DEFAULT_PREFERENCES };
  }
}

export function savePreferences(preferences: UserPreferences): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  } catch {
    // Preferences still apply for the current session when storage is unavailable.
  }
}

export function applyPreferences(preferences: UserPreferences): void {
  const root = document.documentElement;
  const appearance = preferences.appearance === "system"
    ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    : preferences.appearance;
  const radius = RADIUS_PRESETS.find((preset) => preset.id === preferences.radius)!;
  const accent = ACCENT_PRESETS.find((preset) => preset.id === preferences.accent)!;

  root.dataset.theme = appearance;
  root.dataset.density = preferences.compactMode ? "compact" : "comfortable";
  root.classList.toggle("dark", appearance === "dark");
  root.classList.toggle("reduce-motion", preferences.reduceMotion);
  root.style.setProperty("--radius", radius.value);
  root.style.setProperty("--primary", accent.value);
  root.style.setProperty("--primary-foreground", "oklch(0.16 0.02 260)");
  root.style.setProperty("--ring", `color-mix(in oklch, ${accent.value} 58%, transparent)`);
}



