from __future__ import annotations

import hashlib
import json
import random
from datetime import datetime, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "postgres" / "02_seed_data.sql"
random.seed(42)

PAISES = ["Chile", "Peru", "Colombia", "Mexico", "Argentina"]
ESPECIALIDADES = ["Observabilidad", "ITSM", "Automatizacion", "Seguridad", "Cloud", "Datos"]
CANALES = ["Venta Directa", "Partner Andino", "Canal Enterprise", "Marketplace Cloud", "Alianza Regional"]
CLIENTES = [
    "Banco Pacifico", "Retail Nova", "Salud Integral", "Mineria Norte", "Seguros Andes",
    "Telecom Sur", "Universidad Central", "Energia Austral", "Logistica Uno", "Fintech Prisma",
    "Gobierno Digital", "Manufacturas Delta", "Clinica Horizonte", "AgroTech Campo", "Banca Regional",
]
VENDEDORES = ["Carla Rojas", "Miguel Torres", "Andrea Fuentes", "Javier Molina", "Paula Medina"]
PREVENTAS = [
    ("Luis Saira", "Observabilidad"),
    ("Daniela Perez", "ITSM"),
    ("Rodrigo Silva", "Automatizacion"),
    ("Camila Vargas", "Cloud"),
    ("Sebastian Leon", "Seguridad"),
    ("Valentina Castro", "Datos"),
]
ROLES = [
    ("ADMIN", "Administrador de la plataforma"),
    ("PREVENTA", "Especialista tecnico de preventa"),
    ("VENTAS", "Ejecutivo comercial"),
    ("LECTOR", "Usuario de consulta"),
]
TIPOS = ["Demo", "Llamada", "Reunion", "Propuesta", "Investigacion", "Configuracion", "Seguimiento", "Documentacion"]
ESTADOS = ["EN_PREPARACION", "PLANIFICADA", "EN_CURSO", "BLOQUEADA", "COMPLETADA", "CANCELADA"]
PRIORIDADES = ["BAJA", "MEDIA", "ALTA", "CRITICA"]
ETAPAS = ["Prospeccion", "Calificacion", "Demo", "Propuesta", "Negociacion", "Cierre"]
TITULOS = [
    "Preparar demo de observabilidad para cliente bancario",
    "Revisar requerimientos tecnicos de oportunidad ITSM",
    "Configurar ambiente demo para presentacion de automatizacion",
    "Realizar llamada de levantamiento con cliente",
    "Elaborar propuesta tecnica para solucion de monitoreo",
    "Analizar integracion con herramienta existente del cliente",
    "Preparar presentacion ejecutiva para gerencia",
    "Registrar evidencias de prueba de concepto",
    "Revisar arquitectura propuesta con vendedor",
    "Actualizar documentacion tecnica para oportunidad regional",
]


def q(value: object) -> str:
    if value is None:
        return "NULL"
    if isinstance(value, (int, float)):
        return str(value)
    return "'" + str(value).replace("'", "''") + "'"


def ts(days: int, hour: int = 9) -> str:
    return (datetime(2026, 7, 1, hour, 0, 0) + timedelta(days=days)).strftime("%Y-%m-%d %H:%M:%S")


lines: list[str] = [
    "-- Datos sinteticos generados para la POC de preventa",
    "TRUNCATE actividad_adjunto, actividad_evento, actividad, oportunidad, usuario, rol, organizacion, preventas, vendedor, cliente, canal, especialidad, pais RESTART IDENTITY CASCADE;",
]

for pais in PAISES:
    lines.append(f"INSERT INTO pais (pais_nombre) VALUES ({q(pais)});")

for especialidad in ESPECIALIDADES:
    lines.append(f"INSERT INTO especialidad (especialidad_nombre) VALUES ({q(especialidad)});")

for index, canal in enumerate(CANALES, start=1):
    pais_id = ((index - 1) % len(PAISES)) + 1
    especialidad_id = ((index - 1) % len(ESPECIALIDADES)) + 1
    lines.append(f"INSERT INTO canal (canal_nombre, pais_id, especialidad_id) VALUES ({q(canal)}, {pais_id}, {especialidad_id});")

for index, cliente in enumerate(CLIENTES, start=1):
    pais_id = ((index - 1) % len(PAISES)) + 1
    canal_id = ((index - 1) % len(CANALES)) + 1
    lines.append(f"INSERT INTO cliente (cliente_nombre, pais_id, canal_id) VALUES ({q(cliente)}, {pais_id}, {canal_id});")

for vendedor in VENDEDORES:
    lines.append(f"INSERT INTO vendedor (vendedor_nombre) VALUES ({q(vendedor)});")

for nombre, portafolio in PREVENTAS:
    lines.append(f"INSERT INTO preventas (preventas_nombre, portafolio) VALUES ({q(nombre)}, {q(portafolio)});")

for index, pais in enumerate(PAISES, start=1):
    lines.append(f"INSERT INTO organizacion (nombre, pais_id) VALUES ({q('Preventa ' + pais)}, {index});")

for nombre, descripcion in ROLES:
    lines.append(f"INSERT INTO rol (nombre_rol, descripcion) VALUES ({q(nombre)}, {q(descripcion)});")

for index in range(1, 13):
    org_id = ((index - 1) % len(PAISES)) + 1
    rol_id = ((index - 1) % len(ROLES)) + 1
    nombre = f"Usuario Demo {index:02d}"
    email = f"usuario{index:02d}@demo-preventa.local"
    lines.append(f"INSERT INTO usuario (nombre, email, organizacion_id, rol_id) VALUES ({q(nombre)}, {q(email)}, {org_id}, {rol_id});")

for index in range(1, 31):
    cliente_id = ((index - 1) % len(CLIENTES)) + 1
    vendedor_id = ((index - 1) % len(VENDEDORES)) + 1
    preventas_id = ((index - 1) % len(PREVENTAS)) + 1
    canal_id = ((index - 1) % len(CANALES)) + 1
    portafolio = PREVENTAS[preventas_id - 1][1]
    monto = 15000 + (index * 2750)
    etapa = ETAPAS[(index - 1) % len(ETAPAS)]
    lines.append(
        "INSERT INTO oportunidad (cliente_id, vendedor_id, preventas_id, canal_id, solucion_portafolio, monto_estimado, etapa, fecha_creacion) "
        f"VALUES ({cliente_id}, {vendedor_id}, {preventas_id}, {canal_id}, {q(portafolio)}, {monto}, {q(etapa)}, {q(ts(index % 20))});"
    )

for index in range(1, 121):
    estado = ESTADOS[index % len(ESTADOS)]
    resultado = "Cierre tecnico validado" if estado == "COMPLETADA" else None
    avance = 100 if estado == "COMPLETADA" else random.choice([0, 15, 25, 40, 55, 70, 85])
    cliente_id = ((index - 1) % len(CLIENTES)) + 1
    preventas_id = ((index - 1) % len(PREVENTAS)) + 1
    oportunidad_id = ((index - 1) % 30) + 1
    canal_id = ((index - 1) % len(CANALES)) + 1
    especialidad_id = ((index - 1) % len(ESPECIALIDADES)) + 1
    responsable_id = ((index - 1) % 12) + 1
    creado_por = (index % 12) + 1
    actualizado_por = ((index + 3) % 12) + 1
    tipo = TIPOS[(index - 1) % len(TIPOS)]
    titulo = TITULOS[(index - 1) % len(TITULOS)] + f" #{index:03d}"
    detalle = f"Actividad sintetica de preventa para seguimiento de {tipo.lower()}."
    fecha_inicio = ts(index % 28, 8 + (index % 8))
    fecha_fin = ts((index % 28) + 1, 12) if estado in ["COMPLETADA", "CANCELADA"] else None
    prioridad = PRIORIDADES[index % len(PRIORIDADES)]
    lines.append(
        "INSERT INTO actividad (tipo_actividad, titulo, detalle, fecha_inicio, fecha_fin, estado, resultado, avance_pct, prioridad, cliente_id, preventas_id, oportunidad_id, canal_id, especialidad_id, responsable_id, creado_por, actualizado_por, actualizado_en) "
        f"VALUES ({q(tipo)}, {q(titulo)}, {q(detalle)}, {q(fecha_inicio)}, {q(fecha_fin)}, {q(estado)}, {q(resultado)}, {avance}, {q(prioridad)}, {cliente_id}, {preventas_id}, {oportunidad_id}, {canal_id}, {especialidad_id}, {responsable_id}, {creado_por}, {actualizado_por}, {q(ts((index % 28) + 1, 16))});"
    )

event_id = 1
for actividad_id in range(1, 121):
    for paso in range(1, random.randint(2, 5)):
        accion = random.choice(["CREACION", "ACTUALIZACION", "CAMBIO_ESTADO", "COMENTARIO", "REVISION"])
        estado = ESTADOS[(actividad_id + paso) % len(ESTADOS)]
        usuario_id = ((actividad_id + paso) % 12) + 1
        descripcion = f"Evento {event_id} asociado a la actividad {actividad_id}."
        lines.append(
            "INSERT INTO actividad_evento (actividad_id, timestamp_evento, accion, descripcion_actividad, estado_actividad, usuario_id) "
            f"VALUES ({actividad_id}, {q(ts((actividad_id + paso) % 28, 10 + paso))}, {q(accion)}, {q(descripcion)}, {q(estado)}, {usuario_id});"
        )
        event_id += 1

for actividad_id in range(1, 61):
    nombre = f"evidencia_actividad_{actividad_id:03d}.pdf"
    checksum = hashlib.sha256(nombre.encode()).hexdigest()
    metadata = json.dumps({"origen": "demo", "actividad_id": actividad_id})
    lines.append(
        "INSERT INTO actividad_adjunto (actividad_id, nombre_archivo, mime_type, tamano_bytes, checksum_sha256, fuente, external_id, clasificacion, extra_metadata, url_o_ruta, subido_por) "
        f"VALUES ({actividad_id}, {q(nombre)}, 'application/pdf', {20480 + actividad_id * 130}, {q(checksum)}, 'repositorio_demo', {q('EXT-' + str(actividad_id).zfill(4))}, 'EVIDENCIA_TECNICA', {q(metadata)}::jsonb, {q('/demo/evidencias/' + nombre)}, {((actividad_id - 1) % 12) + 1});"
    )

OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"Generado {OUT}")

