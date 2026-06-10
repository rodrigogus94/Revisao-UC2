"""Carrega as atividades a partir de atividades.json."""
import json
from pathlib import Path

_JSON = Path(__file__).parent / "atividades.json"


def carregar_atividades() -> list[dict]:
    with _JSON.open(encoding="utf-8") as f:
        return json.load(f)
