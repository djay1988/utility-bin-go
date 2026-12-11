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
  import QRCodeGeneratorPage from "./pages/generators/qr-code/index.svelte";
  import TimestampGeneratorPage from "./pages/generators/timestamp/index.svelte";
  import RandomDataGeneratorPage from "./pages/generators/random-data/index.svelte";
  import ColorPaletteGeneratorPage from "./pages/generators/color-palette/index.svelte";
  import SlugGeneratorPage from "./pages/generators/slug/index.svelte";
  import PlaceholderImageGeneratorPage from "./pages/generators/placeholder-image/index.svelte";
  import CSSGradientGeneratorPage from "./pages/generators/css-gradient/index.svelte";
  import CryptoIndexPage from "./pages/crypto/index.svelte";
  import Base64EncodePage from "./pages/crypto/base64-encode/index.svelte";
  import Base64DecodePage from "./pages/crypto/base64-decode/index.svelte";
  import HashPage from "./pages/crypto/hash/index.svelte";
  import HMACPage from "./pages/crypto/hmac/index.svelte";
  import URLEncodePage from "./pages/crypto/url-encode/index.svelte";
  import HexPage from "./pages/crypto/hex/index.svelte";
  import JWTPage from "./pages/crypto/jwt/index.svelte";
  import AESGCMPage from "./pages/crypto/aes-gcm/index.svelte";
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
    | "converters/csv-to-json"
    | "converters/tsv-to-json"
    | "converters/json-to-csv"
    | "converters/json-to-xml"
    | "converters/yaml-to-json"
    | "converters/json-to-yaml"
    | "converters/json-to-toml"
    | "converters/xml-to-json"
    | "generators/uuid-generator"
    | "generators/password-generator"
    | "generators/lorem-ipsum-generator"
    | "generators/qr-code"
    | "generators/timestamp"
    | "generators/random-data"
    | "generators/color-palette"
    | "generators/slug"
    | "generators/placeholder-image"
    | "generators/css-gradient"
    | "crypto/base64-encode"
    | "crypto/base64-decode"
    | "crypto/hash"
    | "crypto/hmac"
    | "crypto/url-encode"
    | "crypto/hex"
    | "crypto/jwt"
    | "crypto/aes-gcm";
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
    "converters/csv-to-json": {
      component: CsvToJsonPage,
      title: "CSV to JSON",
      sidebar: "converters",
      props: () => ({ onNavigate: navigate }),
    },
    "converters/tsv-to-json": {
      component: TsvToJsonPage,
      title: "TSV to JSON",
      sidebar: "converters",
      props: () => ({ onNavigate: navigate }),
    },
    "converters/json-to-csv": {
      component: JsonToCsvPage,
      title: "JSON to CSV / TSV",
      sidebar: "converters",
      props: () => ({ onNavigate: navigate }),
    },
    // "converters/json-to-xml": { component: JsonToXmlPage, title: "JSON to XML", sidebar: "converters", props: () => ({ onNavigate: navigate }) },
    "converters/json-to-xml": {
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
    "converters/yaml-to-json": {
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
    "converters/json-to-yaml": {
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
    "converters/json-to-toml": {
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
    "converters/xml-to-json": {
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
    "generators/uuid-generator": {
      component: UUIDGeneratorPage,
      title: "UUID Generator",
      sidebar: "generators",
      props: () => ({ onBack: () => navigate("generators") }),
    },
    "generators/password-generator": {
      component: PasswordGeneratorPage,
      title: "Random String Generator",
      sidebar: "generators",
      props: () => ({ onBack: () => navigate("generators") }),
    },
    "generators/lorem-ipsum-generator": {
      component: LoremIpsumGeneratorPage,
      title: "Lorem Ipsum Generator",
      sidebar: "generators",
      props: () => ({ onBack: () => navigate("generators") }),
    },
    "generators/qr-code": {
      component: QRCodeGeneratorPage,
      title: "QR Code Generator",
      sidebar: "generators",
      props: () => ({ onBack: () => navigate("generators") }),
    },
    "generators/timestamp": {
      component: TimestampGeneratorPage,
      title: "Timestamp Generator",
      sidebar: "generators",
      props: () => ({ onBack: () => navigate("generators") }),
    },
    "generators/random-data": {
      component: RandomDataGeneratorPage,
      title: "Random Data Generator",
      sidebar: "generators",
      props: () => ({ onBack: () => navigate("generators") }),
    },
    "generators/color-palette": {
      component: ColorPaletteGeneratorPage,
      title: "Color Palette Generator",
      sidebar: "generators",
      props: () => ({ onBack: () => navigate("generators") }),
    },
    "generators/slug": {
      component: SlugGeneratorPage,
      title: "Slug Generator",
      sidebar: "generators",
      props: () => ({ onBack: () => navigate("generators") }),
    },
    "generators/placeholder-image": {
      component: PlaceholderImageGeneratorPage,
      title: "Placeholder Image Generator",
      sidebar: "generators",
      props: () => ({ onBack: () => navigate("generators") }),
    },
    "generators/css-gradient": {
      component: CSSGradientGeneratorPage,
      title: "CSS Gradient Generator",
      sidebar: "generators",
      props: () => ({ onBack: () => navigate("generators") }),
    },
    crypto: {
      component: CryptoIndexPage,
      title: "Base64 & Crypto",
      sidebar: "crypto",
      props: () => ({ onNavigate: navigate }),
    },
    "crypto/base64-encode": {
      component: Base64EncodePage,
      title: "Base64 Encode",
      sidebar: "crypto",
      props: () => ({ onBack: () => navigate("crypto") }),
    },
    "crypto/base64-decode": {
      component: Base64DecodePage,
      title: "Base64 Decode",
      sidebar: "crypto",
      props: () => ({ onBack: () => navigate("crypto") }),
    },
    "crypto/hash": {
      component: HashPage,
      title: "Hash Generator",
      sidebar: "crypto",
      props: () => ({ onBack: () => navigate("crypto") }),
    },
    "crypto/hmac": {
      component: HMACPage,
      title: "HMAC Generator",
      sidebar: "crypto",
      props: () => ({ onBack: () => navigate("crypto") }),
    },
    "crypto/url-encode": {
      component: URLEncodePage,
      title: "URL Encode / Decode",
      sidebar: "crypto",
      props: () => ({ onBack: () => navigate("crypto") }),
    },
    "crypto/hex": {
      component: HexPage,
      title: "Hex Encode / Decode",
      sidebar: "crypto",
      props: () => ({ onBack: () => navigate("crypto") }),
    },
    "crypto/jwt": {
      component: JWTPage,
      title: "JWT Inspector",
      sidebar: "crypto",
      props: () => ({ onBack: () => navigate("crypto") }),
    },
    "crypto/aes-gcm": {
      component: AESGCMPage,
      title: "AES-GCM Workspace",
      sidebar: "crypto",
      props: () => ({ onBack: () => navigate("crypto") }),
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
  pageKey={activePage}
  onNavigate={navigate}
  pageTitle={currentRoute.title}
  breadcrumbParent={activePage !== "converters" &&
  currentRoute.sidebar === "converters"
    ? { label: "Converters", id: "converters" }
    : activePage !== "generators" && currentRoute.sidebar === "generators"
      ? { label: "Generators", id: "generators" }
      : activePage !== "crypto" && currentRoute.sidebar === "crypto"
        ? { label: "Base64 & Crypto", id: "crypto" }
      : undefined}
>
  {@const Page = currentRoute.component}
  <Page {...currentRoute.props()} />
</AppShell>
