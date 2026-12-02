import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import wails from "@wailsio/runtime/plugins/vite";
const libPath = fileURLToPath(new URL("./src/lib", import.meta.url));
export default defineConfig({
  server: { host: "127.0.0.1", port: Number(process.env.WAILS_VITE_PORT) || 9245, strictPort: true },
  resolve: { alias: { $lib: libPath } },
  plugins: [svelte(), tailwindcss(), wails("./bindings")],
});
