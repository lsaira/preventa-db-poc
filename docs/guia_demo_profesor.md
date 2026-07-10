# Guia de demo para el profesor

## Mensaje inicial

Este proyecto demuestra una arquitectura hibrida para un area de preventa. PostgreSQL se usa para datos transaccionales, MongoDB para interacciones semiestructuradas y Hadoop para analisis historico.

## Paso 1: levantar entorno

```bash
docker compose up -d
```

Explicar que todo corre localmente y no requiere servicios pagos.

## Paso 2: mostrar PostgreSQL

Ejecutar:

```bash
docker compose exec postgres psql -U preventa_user -d preventa_db -f /scripts/03_queries_demo.sql
```

Puntos a destacar:

- Modelo relacional normalizado.
- Llaves foraneas y restricciones.
- Actividades con estados, prioridades y avance.
- KPIs por preventa, canal y estado.

## Paso 3: mostrar MongoDB

Ejecutar:

```bash
docker compose exec mongodb mongosh /scripts/01_collections.js
docker compose exec mongodb mongosh /scripts/04_indexes.js
docker compose exec mongodb mongosh /scripts/02_seed_data.js
docker compose exec mongodb mongosh /scripts/03_queries_demo.js
```

Puntos a destacar:

- Documentos flexibles para interacciones.
- Referencia logica a `actividad_id` de PostgreSQL.
- Datos de LLM y metadatos que pueden cambiar con el tiempo.

## Paso 4: mostrar Hadoop

Ejecutar:

```bash
docker compose exec hadoop bash /scripts/upload_to_hdfs.sh
docker compose exec hadoop bash /scripts/run_kpi_estado.sh
docker compose exec hadoop bash /scripts/run_kpi_activity_type.sh
docker compose exec hadoop bash /scripts/run_kpi_pais.sh
docker compose exec hadoop bash /scripts/run_kpi_interacciones_tipo.sh
docker compose exec hadoop bash /scripts/run_kpi_avance_preventa.sh
docker compose exec hadoop bash /scripts/run_kpi_bloqueadas_canal.sh
docker compose exec hadoop bash /scripts/run_wordcount_demo.sh
```

Puntos a destacar:

- HDFS local para historicos.
- Analisis batch de grandes volumenes simulados.
- KPIs por estado y tipo.
- Conteo de palabras frecuentes en interacciones.

## Cierre

La prueba de concepto cumple el objetivo porque demuestra persistencia relacional, persistencia documental y procesamiento historico sin frontend, sin datos reales y sin costos de nube.
