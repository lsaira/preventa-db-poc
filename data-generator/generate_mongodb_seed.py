from __future__ import annotations

import json
import random
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "mongodb" / "02_seed_data.js"
random.seed(84)

TIPOS = ["VOZ", "CHAT", "TEXTO", "EMAIL"]
ORIGENES = ["MOBILE", "WEB", "TEAMS", "EMAIL_GATEWAY"]
ETIQUETAS = ["demo", "observabilidad", "itsm", "automatizacion", "cliente_banca", "cloud", "seguridad", "seguimiento"]
RIESGOS = ["bajo", "medio", "alto"]
CLASIFICACIONES = ["seguimiento_tecnico", "demo", "levantamiento", "propuesta", "bloqueo"]


def iso(index: int) -> str:
    value = datetime(2026, 7, 1, 9, 0, tzinfo=timezone.utc) + timedelta(hours=index * 3)
    return value.isoformat().replace("+00:00", "Z")


def js_doc(value: dict) -> str:
    return json.dumps(value, ensure_ascii=False, indent=2)


interacciones = []
for index in range(1, 151):
    tipo = TIPOS[index % len(TIPOS)]
    actividad_id = ((index - 1) % 120) + 1
    interacciones.append({
        "interaccion_id": f"INT-{index:04d}",
        "actividad_id": actividad_id,
        "tipo": tipo,
        "origen": ORIGENES[index % len(ORIGENES)],
        "contenido_original": f"Registrar avance de preventa para actividad {actividad_id}, revisar propuesta tecnica y proximos pasos con cliente.",
        "idioma": "es",
        "audio_url": f"s3://demo/audio/int-{index:04d}.mp3" if tipo == "VOZ" else None,
        "transcripcion_confianza": round(random.uniform(0.78, 0.98), 2),
        "proveedor_stt": "demo_stt" if tipo == "VOZ" else None,
        "modelo_stt": "modelo_transcripcion_demo" if tipo == "VOZ" else None,
        "metadata": {
            "dispositivo": "smartphone" if tipo == "VOZ" else "browser",
            "app_version": "1.0.0",
            "zona_horaria": "America/Santiago",
        },
        "creado_por": ((index - 1) % 12) + 1,
        "creado_en": {"$date": iso(index)},
    })

llm_runs = []
for index in range(1, 101):
    llm_runs.append({
        "llm_run_id": f"LLM-{index:04d}",
        "interaccion_id": f"INT-{index:04d}",
        "modelo": "gpt-demo",
        "prompt_version": "v1.0",
        "input": f"Texto original de interaccion INT-{index:04d}",
        "output": "Campos sugeridos para actividad de preventa",
        "campos_propuestos": {
            "tipo_actividad": random.choice(["Llamada", "Reunion", "Demo", "Seguimiento"]),
            "estado": random.choice(["PLANIFICADA", "EN_CURSO", "BLOQUEADA", "COMPLETADA"]),
            "prioridad": random.choice(["MEDIA", "ALTA", "CRITICA"]),
            "avance_pct": random.choice([20, 40, 60, 80, 100]),
        },
        "aprobado_por_usuario": index % 4 != 0,
        "aprobado_en": {"$date": iso(index + 1)} if index % 4 != 0 else None,
        "tokens": random.randint(280, 780),
        "latencia_ms": random.randint(800, 2400),
        "costo_estimado": round(random.uniform(0.0004, 0.0015), 4),
    })

metadata = []
for index in range(1, 121):
    metadata.append({
        "actividad_id": index,
        "etiquetas": random.sample(ETIQUETAS, 3),
        "sentimiento": random.choice(["positivo", "neutral", "preocupado"]),
        "clasificacion_automatica": random.choice(CLASIFICACIONES),
        "riesgo": random.choice(RIESGOS),
        "fuente": "analisis_ia",
        "contexto_adicional": {
            "requiere_demo": index % 2 == 0,
            "requiere_arquitectura": index % 3 == 0,
            "requiere_cotizacion": index % 5 == 0,
        },
    })

script = [
    'const dbName = process.env.MONGODB_DB || "preventa_nosql";',
    "const database = db.getSiblingDB(dbName);",
    "database.actividad_interaccion.deleteMany({});",
    "database.llm_ejecucion.deleteMany({});",
    "database.actividad_metadata.deleteMany({});",
    f"database.actividad_interaccion.insertMany({js_doc(interacciones)});",
    f"database.llm_ejecucion.insertMany({js_doc(llm_runs)});",
    f"database.actividad_metadata.insertMany({js_doc(metadata)});",
    'print("Datos MongoDB cargados en " + dbName);',
]

OUT.write_text("\n".join(script) + "\n", encoding="utf-8")
print(f"Generado {OUT}")

