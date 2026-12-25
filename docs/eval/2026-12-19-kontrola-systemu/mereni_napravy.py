# Mereni napravy (CODE-v4, 2026-12-24): jen cte prepisy session. Spusteni:
#   python -X utf8 docs/eval/2026-12-19-kontrola-systemu/mereni_napravy.py [od] [do]      (datumy RRRR-MM-DD, vychozi od 2026-12-20)
# Meri na jednu ownerovu zpravu: text pridany hooky (po blocich a po tom, co prislo tesne predtim), zhusteni pameti a vracene zpravy po duvodech.
import collections, glob, io, json, os, re, sys

D = os.path.join(os.path.expanduser("~"), ".claude", "projects", "C--Users-zkuku")
OD = sys.argv[1] if len(sys.argv) > 1 else "2026-12-20"
DO = sys.argv[2] if len(sys.argv) > 2 else "9999-12-31"
HLAVY = [("runa", "RUNA VE ZPRÁVĚ"), ("pamet", "PRAVIDLA Z PAMĚTI K TÉHLE"), ("uzvime", "CO UŽ K TÉHLE"), ("kostra", "KOSTRA V4 K TOMU"),
         ("zmeny", "ZMĚNA SYSTÉMU"), ("vada", "VADA V MÉ MINULÉ"), ("dotyk", "PŘIPOMENUTÍ"), ("karta", "KARTA SESSION")]


def bloky(s):
    if s.startswith("Platí tu: "):   # připomínka při dotyku od 2026-12-25 (jen odkaz)
        return [("dotyk", len(s))]
    poz = sorted((s.find(h), k) for k, h in HLAVY if h in s)
    if not poz:
        return [("jine", len(s))]
    if poz[0][1] in ("dotyk", "karta"):
        return [(poz[0][1], len(s))]
    return [(k, (poz[i + 1][0] if i + 1 < len(poz) else len(s)) - p) for i, (p, k) in enumerate(poz)]


def odkud(s):
    if s.startswith(("<task-notification", "<agent-message", "<teammate", "<side-sessions")) or "SYSTEM NOTIFICATION" in s[:200]:
        return "uloha na pozadi"
    if s.startswith(("Another Claude", "<cross-session")):
        return "jina session"
    return ""


videno = set()
text = collections.Counter()
po = collections.Counter()
vady = collections.Counter()
zprav = zhusteni = vraceno = 0
for f in glob.glob(os.path.join(D, "*.jsonl")):
    posl = "owner"
    for radek in io.open(f, encoding="utf-8", errors="replace"):
        try:
            o = json.loads(radek)
        except Exception:
            continue
        ts = str(o.get("timestamp", ""))[:10]
        if o.get("isSidechain") or not (OD <= ts <= DO):
            continue
        u = o.get("uuid")
        if u:
            if u in videno:
                continue
            videno.add(u)
        t = o.get("type")
        a = o.get("attachment") or {}
        if t == "system" and o.get("subtype") == "compact_boundary":
            zhusteni += 1
            continue
        if o.get("isCompactSummary"):
            continue
        if t == "user" or (t == "attachment" and a.get("type") == "queued_command"):
            m = o.get("message", {}).get("content") if t == "user" else a.get("prompt")
            if isinstance(m, list) and any(isinstance(i, dict) and i.get("type") == "tool_result" for i in m):
                continue
            x = m if isinstance(m, str) else " ".join(i.get("text", "") for i in (m or []) if isinstance(i, dict))
            s = x.lstrip()
            if s.startswith("Stop hook"):
                vraceno += 1
                for v in re.findall(r"Vada:\s*([^:\n]{3,40}):", s) or ["jine"]:
                    vady[v.strip()] += 1
            elif odkud(s):
                posl = odkud(s)
            elif s and not o.get("isMeta") and not s.startswith(("<system", "Tool loaded", "[Request", "<command", "<local-command")):
                posl = "owner"
                zprav += 1
        elif t == "attachment" and str(a.get("type", "")).startswith("hook"):
            x = a.get("content")
            s = x if isinstance(x, str) else "\n".join(map(str, x or []))
            for k, d in bloky(s) if s else []:
                text[k] += d
                po[(k, posl)] += d

z = max(zprav, 1)
print("od", OD, "do", DO, "| ownerovych zprav:", zprav)
print("text z hooku na zpravu:", sum(text.values()) // z, "znaku")
for k, v in text.most_common():
    print("  %-7s %6d | po uloze na pozadi %5d, po jine session %5d" % (k, v // z, po[(k, "uloha na pozadi")] // z, po[(k, "jina session")] // z))
print("zhusteni na 100 zprav:", 100 * zhusteni // z)
print("vracenych zprav:", vraceno, "| duvody:", vady.most_common(8))
