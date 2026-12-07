<script lang="ts">
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  let {
    onNavigate,
  }: { onNavigate: (id: "converters/csv-to-json" | "converters/tsv-to-json" | "converters/json-to-csv" | "converters/json-to-xml" | "converters/yaml-to-json" | "converters/json-to-yaml" | "converters/json-to-toml" | "converters/xml-to-json") => void } = $props();
  const converters = [
    {
      id: "converters/csv-to-json",
      title: "CSV to JSON",
      description: "Convert comma-separated data into JSON.",
    },
    {
      id: "converters/tsv-to-json",
      title: "TSV to JSON",
      description: "Convert tab-separated data into JSON.",
    },
    {
      id: "converters/json-to-csv",
      title: "JSON to CSV / TSV",
      description: "Preview JSON records as a table, then copy or download CSV or TSV.",
    },
    {
      id: "converters/json-to-xml",
      title: "JSON to XML",
      description: "Convert JSON data into XML.",
    },
    { id: "converters/yaml-to-json", title: "YAML to JSON", description: "Convert YAML data into JSON." },
    { id: "converters/json-to-yaml", title: "JSON to YAML", description: "Convert JSON data into YAML." },
    { id: "converters/json-to-toml", title: "JSON to TOML", description: "Convert JSON objects into TOML configuration." },
    { id: "converters/xml-to-json", title: "XML to JSON", description: "Convert XML data into JSON." },
  ] as const;
</script>

<ToolPage
  title="Converters"
  category="Data & Text"
  description="Move data between formats with a clean, predictable workflow."
>
  <div class="converter-grid">
    {#each converters as converter}<button
        class="converter-option"
        onclick={() => onNavigate(converter.id)}
        ><strong>{converter.title}</strong><span>{converter.description}</span
        ></button
      >{/each}
  </div>
</ToolPage>

