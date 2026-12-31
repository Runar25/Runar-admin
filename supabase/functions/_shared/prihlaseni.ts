// Ověření přihlášení se nepovedlo, protože přihlašovací služba neodpověděla (bez stavu nebo 5xx). Člověk přihlášený je, jen to teď nejde
// ověřit, takže dostane 503, ne 401: na 401 appka zavře práci a pošle ho přihlásit se znovu (_prihlaseniVyprselo, runar-auth.js).
// Od 2026-12-30 to uměl jen claude-proxy, od 2026-12-31 všechny funkce, které volá čtenář.
export function prihlaseniNejde(e: { status?: number } | null | undefined): boolean {
  return !!e && !((e.status ?? 0) >= 400 && (e.status ?? 0) < 500);
}
