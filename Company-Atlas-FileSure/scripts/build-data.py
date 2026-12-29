import csv, json
from pathlib import Path
root = Path(__file__).resolve().parent.parent
with (root/'companies.csv').open(encoding='utf-8-sig', newline='') as f:
    rows = list(csv.DictReader(f))
assert len(rows) == len({r['company_number'] for r in rows}), "Duplicate company numbers"
(root/'companies-data.js').write_text('globalThis.COMPANIES = '+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
print(f'Generated {len(rows)} company records')
