import { defineConfig } from "vite";
import { cloudflare } from "@cloudflare/vite-plugin";

// Appku nic nesestavuje: public/ = soubory z gitu tak, jak jsou (scripts/appka_nasad.py). Vite jen zabalí src/index.ts.
export default defineConfig({ plugins: [cloudflare()] });
