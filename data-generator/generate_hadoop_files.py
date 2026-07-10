from __future__ import annotations

import csv
import json
import random
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "hadoop" / "input"
OUT.mkdir(parents=True, exist_ok=True)
random.seed(126)

TIPOS = ["Demo", "Llamada", "Reunion", "Propuesta", "Investigacion", "Configuracion", "Seguimiento", "Documentacion"]
ESTADOS = ["EN_PREPARACION", "PLANIFICADA", "EN_CURSO", "BLOQUEADA", "COMPLETADA", "CANCELADA"]
PAISES = ["Chile", "Peru", "Colombia", "Mexico", "Argentina"]
CANALES = ["Venta Directa", "Partner Andino", "Canal Enterprise", "Marketplace Cloud", "Alianza Regional"]
PREVENTAS = ["Luis Saira", "Daniela Perez", "Rodrigo Silva", "Camila Vargas", "Sebastian Leon", "Valentina Castro"]
INTERACCIONES = ["VOZ", "CHAT", "TEXTO", "EMAIL"]


def iso(index: int) -> str:
    value = datetime(2025, 1, 1, tzinfo=timezone.utc) + timedelta(hours=index * 6)
    return value.isoformat().replace("+00:00", "Z")


with (OUT / "actividades_historicas.csv").open("w", newline="", encoding="utf-8") as file:
    writer = csv.writer(file)
    writer.writerow(["actividad_id", "tipo_actividad", "titulo", "fecha_inicio", "fecha_fin", "estado", "avance_pct", "preventa", "canal", "pais"])
    for index in range(1, 501):
        estado = ESTADOS[index % len(ESTADOS)]
        avance = 100 if estado == "COMPLETADA" else random.choice([0, 10, 25, 40, 60, 80])
        writer.writerow([
            index,
            TIPOS[index % len(TIPOS)],
            f"Actividad historica preventa {index}",
            iso(index),
            iso(index + 1) if estado in ["COMPLETADA", "CANCELADA"] else "",
            estado,
            avance,
            PREVENTAS[index % len(PREVENTAS)],
            CANALES[index % len(CANALES)],
            PAISES[index % len(PAISES)],
        ])

with (OUT / "eventos_historicos.csv").open("w", newline="", encoding="utf-8") as file:
    writer = csv.writer(file)
    writer.writerow(["evento_id", "actividad_id", "timestamp_evento", "accion", "estado_actividad", "usuario_id"])
    for index in range(1, 1001):
        writer.writerow([
            index,
            ((index - 1) % 500) + 1,
            iso(index),
            random.choice(["CREACION", "ACTUALIZACION", "CAMBIO_ESTADO", "COMENTARIO", "REVISION"]),
            ESTADOS[index % len(ESTADOS)],
            ((index - 1) % 12) + 1,
        ])

with (OUT / "interacciones_historicas.json").open("w", encoding="utf-8") as file:
    for index in range(1, 701):
        actividad_id = ((index - 1) % 500) + 1
        doc = {
            "interaccion_id": f"HINT-{index:05d}",
            "actividad_id": actividad_id,
            "tipo": INTERACCIONES[index % len(INTERACCIONES)],
            "contenido": f"Interaccion historica para revisar avance propuesta tecnica demo arquitectura cliente actividad {actividad_id}",
            "creado_en": iso(index),
            "pais": PAISES[index % len(PAISES)],
            "canal": CANALES[index % len(CANALES)],
        }
        file.write(json.dumps(doc, ensure_ascii=False) + "\n")

print(f"Generados archivos historicos en {OUT}")

