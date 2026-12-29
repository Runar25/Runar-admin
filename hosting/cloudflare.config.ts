import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "runar-app",
		entrypoint,
		compatibilityDate: "2026-12-22",
		// Adresa appky (owner 2026-12-22 „ano, zapni app.therunekeeper.com“); záznam v DNS a certifikát zakládá Cloudflare při nasazení.
		domains: ["app.therunekeeper.com"],
		workersDev: true,
		assets: {
			// Adresy přesně jako dnes: výchozí režim přesměruje runar-reader.html na /runar-reader. Service worker (v2/sw.js) stránku
			// ukládá pod adresou z HTML a přesměrovanou odpověď prohlížeč při otevření odmítne = appka by se neotevřela.
			htmlHandling: "none",
			notFoundHandling: "none",
			runWorkerFirst: ["/audio/*"],
		},
		env: { ASSETS: bindings.assets() },
	},
});
