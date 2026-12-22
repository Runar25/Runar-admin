"""Které ownerovy odkazy na konverzace s Gemini chybí v rejstříku.

Proč (H218, 2026-12-21): užitečné nálezy z rozhovorů s Gemini zapadaly a session je pak „objevovala“ znovu.
Rejstřík: docs/eval/2026-11-26-v4-sfery/konzultace/gemini-rejstrik.md. Skript projde přepisy Claude Code
(~/.claude/projects/*/*.jsonl, jen zprávy ownera) a vypíše odkazy, které v rejstříku nejsou. Návratový kód 1 = něco chybí.
Použití: python -X utf8 scripts/utils/gemini_rejstrik.py
"""
import glob, hashlib, json, os, re, sys

PAT = re.compile(r"https://(?:share\.gemini\.google|gemini\.google\.com/share|g\.co/gemini/share)/([A-Za-z0-9_-]+)")
REJ = os.path.join(os.path.dirname(__file__), "..", "..", "docs", "eval", "2026-11-26-v4-sfery", "konzultace", "gemini-rejstrik.md")

# Rozhovory, které do veřejného repa nepatří: jen otisk kódu, odkaz ani téma do hloubky sem nepiš.
MIMO = {"eda6f035e21e"}   # 2026-12-22, bezpečnost webu a appky, vede CODE-web


def odkazy_ownera():
    nalez = {}
    for f in glob.glob(os.path.expanduser("~/.claude/projects/*/*.jsonl")):
        try:
            radky = open(f, encoding="utf-8").read().splitlines()
        except Exception:
            continue
        for ln in radky:
            try:
                o = json.loads(ln)
            except Exception:
                continue
            if o.get("type") != "user":
                continue
            c = o.get("message", {}).get("content")
            texty = [c] if isinstance(c, str) else [b.get("text", "") for b in (c or []) if isinstance(b, dict) and b.get("type") == "text"]
            for t in texty:
                # shrnutí po compactu a připomínky nejsou ownerova slova
                if "<system-reminder>" in t[:200] or "Summary:" in t[:300]:
                    continue
                for kod in PAT.findall(t):
                    ts = o.get("timestamp", "")
                    if kod not in nalez or ts < nalez[kod]:
                        nalez[kod] = ts
    return nalez


def main():
    rej = open(REJ, encoding="utf-8").read()
    chybi = sorted((ts, k) for k, ts in odkazy_ownera().items() if k not in rej and hashlib.sha1(k.encode()).hexdigest()[:12] not in MIMO)
    for ts, k in chybi:
        print("CHYBÍ v rejstříku: %s https://share.gemini.google/%s" % (ts[:16], k))
    print("%d odkazů chybí" % len(chybi) if chybi else "rejstřík má všechny ownerovy odkazy")
    return 1 if chybi else 0


if __name__ == "__main__":
    sys.exit(main())
