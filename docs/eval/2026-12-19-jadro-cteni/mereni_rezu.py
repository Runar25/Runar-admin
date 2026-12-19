import json, re, glob, os, collections
# Kolik příkazů v přepisech session pouští nástroj repa (node/python skript) a výstup pak řeže (head/tail/cut/grep/sed -n).
base = r"C:\Users\zkuku\.claude\projects\C--Users-zkuku"
soubory = sorted(glob.glob(os.path.join(base, "*.jsonl")), key=os.path.getmtime)[-6:]
NASTROJ = re.compile(r"\b(node|python)\b[^|;&]*?(scripts/|check-|smoke|is-)")
REZ = re.compile(r"\|\s*(head|tail|cut|grep|sed -n|wc)\b")
celkem = collections.Counter()
for f in soubory:
    c = collections.Counter()
    with open(f, encoding="utf-8") as fh:
        for line in fh:
            try:
                o = json.loads(line)
            except Exception:
                continue
            if o.get("type") != "assistant":
                continue
            for b in (o.get("message", {}).get("content") or []):
                if not isinstance(b, dict) or b.get("type") != "tool_use" or b.get("name") != "Bash":
                    continue
                cmd = b.get("input", {}).get("command", "")
                for cast in re.split(r"(?:&&|;|\n)", cmd):
                    if NASTROJ.search(cast):
                        c["nastroj"] += 1
                        if REZ.search(cast):
                            c["rezany"] += 1
    print(os.path.basename(f)[:8], dict(c))
    celkem.update(c)
print("celkem", dict(celkem))
