// Rúnar na Cloudflare: soubory appky posílá Cloudflare sám (zdarma, bez volání téhle funkce); sem jde jen audio/ a adresa,
// která jako soubor neexistuje.
// Proč (CODE-tune 2026-12-22): Workers na soubor s hlavičkou Range vrátí celý soubor (200), ne kus (206)
// (developers.cloudflare.com/workers/static-assets/billing-and-limitations, „Range requests“), a Safari pak zvuk nepřehraje —
// tatáž vada jako u service workeru 2026-10-28 (v2/sw.js, komentář u /audio/). GitHub Pages kusy umí.
interface Env {
	ASSETS: { fetch(r: Request): Promise<Response> };
}

const STARA = "/Runar-admin/v2/";

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		// Kořen → reader; stará cesta z GitHub Pages → tatáž stránka bez ní (odkazy a zkušební adresa z 2026-12-22). Cesta se nastavuje
		// na URL téhož serveru, ne skládá jako text: „/Runar-admin/v2//cizi.cz“ by jinak přesměrovala na cizí web.
		const cil = new URL(request.url);
		if (cil.pathname === "/" || cil.pathname.startsWith(STARA)) {
			cil.pathname = "/" + (cil.pathname.slice(STARA.length).replace(/^[/\\]+/, "") || "runar-reader.html");
			return new Response(null, { status: 302, headers: { Location: cil.href } });
		}

		const range = request.headers.get("Range");
		const hlavicky = new Headers(request.headers);
		hlavicky.delete("Range");
		hlavicky.delete("If-Range");
		const cely = await env.ASSETS.fetch(new Request(request.url, { method: request.method, headers: hlavicky }));
		// Překlep v adrese nebo /index.html: člověk dostal prázdnou bílou stránku (2027-01-01). Kdo otevírá stránku, jde do appky; chybějící
		// soubor (obrázek, skript, kontrola appka_nasad.py --over) dostane dál 404, ať se chyba pozná.
		if (cely.status === 404 && request.method === "GET" && request.headers.get("Sec-Fetch-Mode") === "navigate") {
			return new Response(null, { status: 302, headers: { Location: new URL("/runar-reader.html", request.url).href, "Cache-Control": "no-store" } });
		}
		if (cely.status !== 200 || !new URL(request.url).pathname.includes("/audio/")) return cely;

		const h = new Headers(cely.headers);
		h.set("Accept-Ranges", "bytes");
		// Víc kusů naráz nebo nečitelný Range: server ho smí ignorovat a poslat celek (RFC 9110, 14.2).
		const m = range ? /^bytes=([0-9]*)-([0-9]*)$/.exec(range.trim()) : null;
		if (!m || (m[1] === "" && m[2] === "") || request.method !== "GET") {
			return new Response(cely.body, { status: 200, headers: h });
		}

		const data = await cely.arrayBuffer();
		const n = data.byteLength;
		const odKonce = m[1] === "";
		const od = odKonce ? Math.max(0, n - Number(m[2])) : Number(m[1]);
		const po = odKonce || m[2] === "" ? n - 1 : Math.min(Number(m[2]), n - 1);
		h.delete("Content-Length");
		h.delete("Content-Encoding");
		if (od >= n || od > po) {
			h.set("Content-Range", `bytes */${n}`);
			return new Response(null, { status: 416, headers: h });
		}
		h.set("Content-Range", `bytes ${od}-${po}/${n}`);
		return new Response(data.slice(od, po + 1), { status: 206, headers: h });
	},
};
