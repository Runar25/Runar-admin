import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "runar-app",
		entrypoint,
		compatibilityDate: "2026-12-22",
		assets: {
			// Adresy přesně jako dnes: výchozí režim přesměruje runar-reader.html na /runar-reader a service worker (v2/sw.js) by pak
			// stránku bral z mezipaměti místo ze sítě = lidé by drželi starou verzi appky.
			htmlHandling: "none",
			notFoundHandling: "none",
			runWorkerFirst: ["/Runar-admin/v2/audio/*"],
		},
		env: { ASSETS: bindings.assets() },
	},
});
