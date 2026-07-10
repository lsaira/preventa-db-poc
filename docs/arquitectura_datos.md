# Arquitectura de datos

## Vision general

La prueba de concepto separa los datos segun su naturaleza:

- PostgreSQL guarda datos transaccionales y relaciones fuertes.
- MongoDB guarda interacciones, ejecuciones LLM y metadatos flexibles.
- Hadoop/HDFS guarda historicos para analisis masivo y procesamiento batch.

## Flujo conceptual

1. El equipo de preventa registra oportunidades, actividades y eventos.
2. PostgreSQL mantiene trazabilidad operacional y consistencia referencial.
3. Las interacciones por voz, chat, texto o correo quedan en MongoDB.
4. Los historicos se exportan a archivos CSV/JSON.
5. Hadoop procesa indicadores agregados para analisis historico.

## Motores

### PostgreSQL

Usado para entidades estructuradas: paises, canales, clientes, vendedores, preventas, usuarios, oportunidades, actividades, eventos y adjuntos.

### MongoDB

Usado para documentos semiestructurados que pueden crecer o cambiar: transcripciones, resultados de modelos LLM, etiquetas, sentimiento, clasificacion automatica y contexto adicional.

### Hadoop

Usado para simular analisis historico de alto volumen sin servicios pagos. Los archivos se cargan a HDFS y los scripts generan KPIs sobre estados, tipos, paises e interacciones.

## Decisiones de costo cero

- PostgreSQL local via Docker o Neon Free.
- MongoDB local via Docker o Atlas M0.
- Hadoop solo local para evitar costos de nube.
- Datos sinteticos generados localmente.

