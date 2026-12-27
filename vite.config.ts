import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { fileURLToPath } from "node:url";

export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { input: ["index.html", "privacy/index.html", "legal/index.html"] } },
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
