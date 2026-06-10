"""Script auxiliar: extrai ATIVIDADES do atividades.js para atividades.json."""
import json
import re
from pathlib import Path

JS_PATH = Path(__file__).parent / "atividades.js"
JSON_PATH = Path(__file__).parent / "atividades.json"

content = JS_PATH.read_text(encoding="utf-8")
pattern = re.compile(
    r'\{\s*id:\s*(\d+),\s*titulo:\s*"([^"]+)",\s*explicacao:\s*`([\s\S]*?)`,\s*codigo:\s*`([\s\S]*?)`\s*\}',
    re.MULTILINE,
)
atividades = [
    {
        "id": int(m[0]),
        "titulo": m[1],
        "explicacao": m[2].strip(),
        "codigo": m[3],
    }
    for m in pattern.findall(content)
]

JSON_PATH.write_text(json.dumps(atividades, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"{len(atividades)} atividades exportadas para {JSON_PATH.name}")
