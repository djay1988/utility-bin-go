<script lang="ts">
  import { RotateCcw } from "@lucide/svelte";
  import ToolPage from "$lib/components/layout/ToolPage.svelte";
  import { notify } from "$lib/notifications.svelte";
  import { parse, stringify } from "yaml";
  import { stringify as stringifyTOML } from "smol-toml";
  import { XMLParser } from "fast-xml-parser";
  import XMLBuilder from "fast-xml-builder";

  let {
    title,
    sourceFormat,
    targetFormat,
    onNavigate,
  }: {
    title: string;
    sourceFormat: string;
    targetFormat: string;
    onNavigate: (id: "converters") => void;
  } = $props();

  let source = $state("");
  let output = $state("");

  function getSampleData(): string {
    if (sourceFormat === "YAML" && targetFormat === "JSON") {
      return `
name: John Doe
age: 30
email: john@example.com
address:
  street: 123 Main St
  city: New York
  zip: "10001"
hobbies:
  - reading
  - coding
  - hiking
active: true`;
    }
    if (
      sourceFormat === "JSON" &&
      (targetFormat === "YAML" || targetFormat === "XML" || targetFormat === "TOML")
    ) {
      return `{
  "name": "John Doe",
  "age": 30,
  "email": "john@example.com",
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "zip": "10001"
  },
  "hobbies": ["reading", "coding", "hiking"],
  "active": true
}`;
    }
    if (sourceFormat === "XML" && targetFormat === "JSON") {
      return `<?xml version="1.0" encoding="UTF-8"?>
<root>
  <name>John Doe</name>
  <age>30</age>
  <email>john@example.com</email>
  <address>
    <street>123 Main St</street>
    <city>New York</city>
    <zip>10001</zip>
  </address>
  <hobbies>
      <item>reading</item>
      <item>coding</item>
      <item>hiking</item>
  </hobbies>
  <active>true</active>
</root>`;
    }
    return "";
  }

  function loadSample() {
    const sample = getSampleData();
    if (!sample) return;
    source = sample;
    handleSourceInput(sample);
    notify("Sample loaded.", "info");
  }

  function handleSourceInput(_value: string) {
    if (sourceFormat === "YAML" && targetFormat === "JSON") {
      output = convertYAMLToJSON(_value);
    } else if (sourceFormat === "JSON" && targetFormat === "YAML") {
      output = convertJSONToYAML(_value);
    } else if (sourceFormat === "JSON" && targetFormat === "TOML") {
      output = convertJSONToTOML(_value);
    } else if (sourceFormat === "XML" && targetFormat === "JSON") {
      output = convertXMLToJSON(_value);
    } else if (sourceFormat === "JSON" && targetFormat === "XML") {
      output = convertJSONToXML(_value);
    } else {
      output = "Conversion not supported";
    }
  }

  function convertJSONToYAML(jsonString: string): string {
    try {
      const jsonObject = JSON.parse(jsonString);
      return stringify(jsonObject);
    } catch (error) {
      console.error("Error converting JSON to YAML:", error);
      return "Invalid JSON input";
    }
  }

  function convertJSONToTOML(jsonString: string): string {
    try {
      const jsonValue: unknown = JSON.parse(jsonString);
      if (jsonValue === null || typeof jsonValue !== "object" || Array.isArray(jsonValue)) {
        return "TOML requires a JSON object at the top level.";
      }
      return stringifyTOML(jsonValue);
    } catch (error) {
      console.error("Error converting JSON to TOML:", error);
      return "Invalid JSON input";
    }
  }

  function convertYAMLToJSON(yamlString: string): string {
    try {
      return JSON.stringify(parse(yamlString), null, 2);
    } catch (error) {
      console.error("Error converting YAML to JSON:", error);
      return "Invalid YAML input";
    }
  }
  function convertJSONToXML(jsonString: string): string {
    try {
      const jsonObject = JSON.parse(jsonString);
      const builder = new XMLBuilder({ format: true, ignoreAttributes: false });
      return builder.build(jsonObject);
    } catch (error) {
      console.error("Error converting JSON to XML:", error);
      return "Invalid JSON input";
    }
  }

  function convertXMLToJSON(xmlString: string): string {
    try {
      const parser = new XMLParser({
        ignoreDeclaration: true,
        parseTagValue: false,
      });

      const json = parser.parse(xmlString);
      return JSON.stringify(json, null, 2);
    } catch (error) {
      return "Invalid XML input";
    }
  }

  function handleCopyOutput() {
    // TODO: Implement copying the converted output.
  }
</script>

<ToolPage
  {title}
  category="Converters"
  description="Convert data between formats."
  backLabel="All converters"
  onBack={() => onNavigate("converters")}
>
  <div class="converter-card">
    <div class="field">
      <div class="pane-heading">
        <label for="converter-source">{sourceFormat}</label>
        <div class="actions">
          <button class="btn btn-small" type="button" onclick={loadSample}
            ><RotateCcw size={14} />Sample</button
          >
        </div>
      </div>
      <textarea
        id="converter-source"
        bind:value={source}
        oninput={(event) => handleSourceInput(event.currentTarget.value)}
        placeholder={`Paste ${sourceFormat} here`}
        spellcheck="false"></textarea>
    </div>

    <div class="field">
      <div class="pane-heading">
        <label for="converter-output">{targetFormat}</label>
        <button class="btn btn-small" type="button" onclick={handleCopyOutput}>Copy</button>
      </div>
      <textarea id="converter-output" bind:value={output} spellcheck="false"
      ></textarea>
    </div>
  </div>
</ToolPage>
