# Sistema de Gestion de Actividades y Avances de Preventa

Prueba de concepto academica para el curso Base de Datos II. El proyecto demuestra una arquitectura hibrida de datos para un area de preventa usando PostgreSQL, MongoDB y Hadoop/HDFS local.

## Objetivo

Centralizar actividades, oportunidades, eventos, adjuntos e interacciones de preventa para demostrar:

- Modelo relacional normalizado en PostgreSQL.
- Datos semiestructurados en MongoDB.
- Analisis historico tipo Big Data con Hadoop local.
- Carga de datos sinteticos sin informacion real ni credenciales.
- Consultas y validaciones listas para una demo.

## Estructura

```text
.
|-- README.md
|-- .env.example
|-- docker-compose.yml
|-- postgres/
|-- mongodb/
|-- hadoop/
|-- data-generator/
`-- docs/
```

## Requisitos

- Docker Desktop.
- Python 3.10 o superior, solo si se desean regenerar datos.
- Cliente `psql` opcional para conectarse desde la maquina local.
- `mongosh` opcional para conectarse desde la maquina local.

## Configuracion

1. Copiar `.env.example` a `.env`.
2. Mantener los valores locales para Docker o reemplazarlos por credenciales de Neon Free y MongoDB Atlas M0.
3. No guardar secretos reales en el repositorio.

## Ejecucion local con Docker

Levantar PostgreSQL, MongoDB y Hadoop single-node:

```bash
docker compose up -d
```

Verificar contenedores:

```bash
docker compose ps
```

## PostgreSQL local

Los scripts dentro de `postgres/` se montan automaticamente en `/docker-entrypoint-initdb.d/`. Al crear por primera vez el contenedor, PostgreSQL ejecuta:

1. `01_schema.sql`
2. `02_seed_data.sql`
3. `04_views_kpis.sql`
4. `05_validation_tests.sql`

Para ejecutar consultas demo:

```bash
docker compose exec postgres psql -U preventa_user -d preventa_db -f /scripts/03_queries_demo.sql
```

Conexion local:

```bash
docker compose exec postgres psql -U preventa_user -d preventa_db
```

## MongoDB local

Cargar colecciones, indices y datos:

```bash
docker compose exec mongodb mongosh /scripts/01_collections.js
docker compose exec mongodb mongosh /scripts/04_indexes.js
docker compose exec mongodb mongosh /scripts/02_seed_data.js
```

Ejecutar consultas demo:

```bash
docker compose exec mongodb mongosh /scripts/03_queries_demo.js
```

## Hadoop local

Hadoop se ejecuta en modo single-node con HDFS y MapReduce.

Subir archivos historicos:

```bash
docker compose exec hadoop bash /scripts/upload_to_hdfs.sh
```

Ejecutar KPIs:

```bash
docker compose exec hadoop bash /scripts/run_kpi_estado.sh
docker compose exec hadoop bash /scripts/run_kpi_activity_type.sh
docker compose exec hadoop bash /scripts/run_kpi_pais.sh
docker compose exec hadoop bash /scripts/run_kpi_interacciones_tipo.sh
docker compose exec hadoop bash /scripts/run_kpi_avance_preventa.sh
docker compose exec hadoop bash /scripts/run_kpi_bloqueadas_canal.sh
docker compose exec hadoop bash /scripts/run_wordcount_demo.sh
```

Los resultados quedan en HDFS bajo `/preventa/output`.

## Regenerar datos sinteticos

Los datos ya estan generados, pero pueden recrearse:

```bash
python data-generator/generate_postgres_seed.py
python data-generator/generate_mongodb_seed.py
python data-generator/generate_hadoop_files.py
```

Los generadores son deterministas y no usan datos reales.

## Neon Free

Para usar PostgreSQL en Neon:

1. Crear un proyecto gratuito en Neon.
2. Copiar host, usuario, base de datos y password en `.env`.
3. Ejecutar los scripts SQL en orden desde un cliente compatible con PostgreSQL.
4. Usar `POSTGRES_SSLMODE=require`.

## MongoDB Atlas M0

Para usar MongoDB Atlas:

1. Crear un cluster M0 gratuito.
2. Crear un usuario de base de datos.
3. Autorizar la IP de conexion.
4. Configurar `MONGODB_URI` y `MONGODB_DB` en `.env`.
5. Ejecutar los scripts `mongodb/*.js` con `mongosh`.

## Orden recomendado para la demo

1. Explicar el problema: informacion de preventa dispersa.
2. Mostrar arquitectura hibrida en `docs/arquitectura_datos.md`.
3. Crear y cargar PostgreSQL.
4. Ejecutar consultas de actividades, avances y bloqueos.
5. Cargar MongoDB y mostrar interacciones/LLM.
6. Subir historicos a Hadoop y ejecutar KPIs.
7. Cerrar con validaciones y criterios de aceptacion.

## Entrega y despliegue

La estrategia recomendada es ejecutar la demo local con Docker y publicar el codigo en GitHub para revision. Ver `docs/despliegue_entrega.md`.

## Problemas comunes

- Si PostgreSQL no recarga scripts, eliminar el volumen Docker y levantar de nuevo.
- Si Hadoop demora, esperar a que NameNode y DataNode terminen de iniciar.
- Si `mongosh` no encuentra scripts, verificar que Docker Compose monto `./mongodb:/scripts`.
- Si se usa nube gratuita, revisar limites de conexion, IP permitida y SSL.
