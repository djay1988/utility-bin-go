<script lang="ts">
  import { onMount, type Component } from "svelte";
  import AppShell from "$lib/components/layout/AppShell.svelte";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  import SettingsPage from "$lib/components/settings/SettingsPage.svelte";
  import OverviewPage from "./pages/overview/OverviewPage.svelte";
  import ConvertersPage from "./pages/converters/ConvertersPage.svelte";
  import CsvToJsonPage from "./pages/converters/csv-to-json/index.svelte";
  import TsvToJsonPage from "./pages/converters/tsv-to-json/index.svelte";
  import JsonToCsvPage from "./pages/converters/json-to-csv/index.svelte";
  import TextFormatConverterPage from "./pages/converters/TextFormatConverterPage.svelte";
  import GeneratorsPage from "./pages/generators/GeneratorsPage.svelte";
  import UUIDGeneratorPage from "./pages/generators/uuid/index.svelte";
  import PasswordGeneratorPage from "./pages/generators/password/index.svelte";
  import LoremIpsumGeneratorPage from "./pages/generators/lorem-ipsum/index.svelte";
  import type { ToolId } from "$lib/platform";
  import {
    applyPreferences,
    DEFAULT_PREFERENCES,
    readPreferences,
    savePreferences,
    type UserPreferences,
  } from "$lib/preferences";

  type PageId =
    | ToolId
    | "overview"
    | "settings"
    | "csv-to-json"
    | "tsv-to-json"
    | "json-to-csv"
    | "json-to-xml"
    | "yaml-to-json"
    | "json-to-yaml"
    | "json-to-toml"
    | "xml-to-json"
    | "uuid-generator"
    | "password-generator"
    | "lorem-ipsum-generator";
  type SidebarPage = ToolId | "overview" | "settings";
  type Route = {
    component: Component<any>;
    title: string;
    sidebar: SidebarPage;
    props: () => Record<string, unknown>;
  };
  let activePage = $state<PageId>("overview");
  let preferences = $state<UserPreferences>(readPreferences());

  function navigate(id: PageId) {
    activePage = id;
  }
  function updatePreference<Key extends keyof UserPreferences>(
    key: Key,
    value: UserPreferences[Key],
  ) {
    preferences = { ...preferences, [key]: value };
    savePreferences(preferences);
    applyPreferences(preferences);
  }
  function resetPreferences() {
    preferences = { ...DEFAULT_PREFERENCES };
    savePreferences(preferences);
    applyPreferences(preferences);
  }

  const routes: Record<PageId, Route> = {
    overview: {
      component: OverviewPage,
      title: "Overview",
      sidebar: "overview",
      props: () => ({ onNavigate: navigate }),
    },
    settings: {
      component: SettingsPage,
      title: "Settings",
      sidebar: "settings",
      props: () => ({
        preferences,
        onChange: updatePreference,
        onReset: resetPreferences,
      }),
    },
    converters: {
      component: ConvertersPage,
      title: "Converters",
      sidebar: "converters",
      props: () => ({ onNavigate: navigate }),
    },
    "csv-to-json": {
      component: CsvToJsonPage,
      title: "CSV to JSON",
      sidebar: "converters",
      props: () => ({ onNavigate: navigate }),
    },
    "tsv-to-json": {
      component: TsvToJsonPage,
      title: "TSV to JSON",
      sidebar: "converters",
      props: () => ({ onNavigate: navigate }),
    },
    "json-to-csv": {
      component: JsonToCsvPage,
      title: "JSON to CSV / TSV",
      sidebar: "converters",
      props: () => ({ onNavigate: navigate }),
    },
    // "json-to-xml": { component: JsonToXmlPage, title: "JSON to XML", sidebar: "converters", props: () => ({ onNavigate: navigate }) },
    "json-to-xml": {
      component: TextFormatConverterPage,
      title: "JSON to XML",
      sidebar: "converters",
      props: () => ({
        title: "JSON to XML",
        sourceFormat: "JSON",
        targetFormat: "XML",
        onNavigate: navigate,
      }),
    },
    "yaml-to-json": {
      component: TextFormatConverterPage,
      title: "YAML to JSON",
      sidebar: "converters",
      props: () => ({
        title: "YAML to JSON",
        sourceFormat: "YAML",
        targetFormat: "JSON",
        onNavigate: navigate,
      }),
    },
    "json-to-yaml": {
      component: TextFormatConverterPage,
      title: "JSON to YAML",
      sidebar: "converters",
      props: () => ({
        title: "JSON to YAML",
        sourceFormat: "JSON",
        targetFormat: "YAML",
        onNavigate: navigate,
      }),
    },
    "json-to-toml": {
      component: TextFormatConverterPage,
      title: "JSON to TOML",
      sidebar: "converters",
      props: () => ({
        title: "JSON to TOML",
        sourceFormat: "JSON",
        targetFormat: "TOML",
        onNavigate: navigate,
      }),
    },
    "xml-to-json": {
      component: TextFormatConverterPage,
      title: "XML to JSON",
      sidebar: "converters",
      props: () => ({
        title: "XML to JSON",
        sourceFormat: "XML",
        targetFormat: "JSON",
        onNavigate: navigate,
      }),
    },
    generators: {
      component: GeneratorsPage,
      title: "Generators",
      sidebar: "generators",
      props: () => ({ onNavigate: navigate }),
    },
    "uuid-generator": {
      component: UUIDGeneratorPage,
      title: "UUID Generator",
      sidebar: "generators",
      props: () => ({ onBack: () => navigate("generators") }),
    },
    "password-generator": {
      component: PasswordGeneratorPage,
      title: "Password Generator",
      sidebar: "generators",
      props: () => ({ onBack: () => navigate("generators") }),
    },
    "lorem-ipsum-generator": {
      component: LoremIpsumGeneratorPage,
      title: "Lorem Ipsum Generator",
      sidebar: "generators",
      props: () => ({ onBack: () => navigate("generators") }),
    },
    crypto: {
      component: ToolPage,
      title: "Base64 & Crypto",
      sidebar: "crypto",
      props: () => ({
        title: "Base64 & Crypto",
        category: "Data & Text",
        description:
          "Encode, decode, and work with common cryptographic formats.",
      }),
    },
    "json-tools": {
      component: ToolPage,
      title: "JSON Tools",
      sidebar: "json-tools",
      props: () => ({
        title: "JSON Tools",
        category: "Data & Text",
        description: "Format, validate, compare, and inspect JSON data.",
      }),
    },
    "speed-test": {
      component: ToolPage,
      title: "Speed Test",
      sidebar: "speed-test",
      props: () => ({
        title: "Speed Test",
        category: "Network",
        description:
          "Check your connection with a simple, at-a-glance speed test.",
      }),
    },
    "api-client": {
      component: ToolPage,
      title: "API Client",
      sidebar: "api-client",
      props: () => ({
        title: "API Client",
        category: "Network",
        description:
          "Compose requests and inspect responses from one focused workspace.",
      }),
    },
    "screen-capture": {
      component: ToolPage,
      title: "Screen Capture",
      sidebar: "screen-capture",
      props: () => ({
        title: "Screen Capture",
        category: "Media",
        description: "Capture your screen and prepare recordings for export.",
      }),
    },
    "image-compressor": {
      component: ToolPage,
      title: "Image Compressor",
      sidebar: "image-compressor",
      props: () => ({
        title: "Image Compressor",
        category: "Media",
        description:
          "Compress batches of images and compare their output size.",
      }),
    },
  };
  const currentRoute = $derived(routes[activePage]);

  onMount(() => {
    applyPreferences(preferences);
    const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
    const syncSystemTheme = () => {
      if (preferences.appearance === "system") applyPreferences(preferences);
    };
    colorScheme.addEventListener("change", syncSystemTheme);
    return () => colorScheme.removeEventListener("change", syncSystemTheme);
  });
</script>

<AppShell
  activeTool={currentRoute.sidebar}
  onNavigate={navigate}
  pageTitle={currentRoute.title}
  breadcrumbParent={activePage !== "converters" &&
  currentRoute.sidebar === "converters"
    ? { label: "Converters", id: "converters" }
    : activePage !== "generators" && currentRoute.sidebar === "generators"
      ? { label: "Generators", id: "generators" }
    : undefined}
>
  {@const Page = currentRoute.component}
  <Page {...currentRoute.props()} />
</AppShell>
