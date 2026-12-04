from pathlib import Path
import json, sys
root=Path(__file__).resolve().parents[1]
idx=json.loads((root/"data/index.json").read_text(encoding="utf-8"))
errors=[]
for item in idx:
    p=root/"data"/f"{item['date']}.json"
    if not p.exists():
        errors.append(f"missing {p.name}")
        continue
    d=json.loads(p.read_text(encoding="utf-8"))
    for key in ["date","weekday","title","mainline","quotes","trend","scenarios","intraday","checklist","switch","note"]:
        if key not in d: errors.append(f"{p.name}: missing {key}")
    if d.get("date")!=item["date"]: errors.append(f"{p.name}: date mismatch")
    if len(d.get("quotes",[]))!=3: errors.append(f"{p.name}: quotes should contain 3 items")
    if len(d.get("scenarios",[]))!=3: errors.append(f"{p.name}: scenarios should contain 3 items")
if errors:
    print("\n".join(errors)); sys.exit(1)
print(f"OK: {len(idx)} daily notes validated")
