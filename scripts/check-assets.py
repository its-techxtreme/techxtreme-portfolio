"""Check that every /assets/ path referenced in src actually exists on disk."""
import os
import re

src = ""
for root, _dirs, files in os.walk("src"):
    for f in files:
        if f.endswith((".ts", ".tsx")):
            src += open(os.path.join(root, f), encoding="utf-8", errors="ignore").read()

refs = set(re.findall(r"""['"](/assets/[^'"\s)]+)""", src))
missing = sorted(r for r in refs if not os.path.exists("public" + r))
print(f"asset refs: {len(refs)}, missing: {len(missing)}")
for m in missing:
    print("  MISSING", m)
