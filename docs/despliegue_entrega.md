# Despliegue y entrega

## Estrategia recomendada

La entrega se maneja en dos capas:

1. Demo operativa local con Docker.
2. Publicacion del repositorio en GitHub para revision academica.

Esta estrategia evita costos, no requiere frontend y mantiene Hadoop en local, como pide el PRD.

## Demo local

Ejecutar los servicios:

```bash
docker compose up -d
```

Servicios disponibles:

| Servicio | Uso | Puerto |
| --- | --- | --- |
| PostgreSQL | Modelo relacional y KPIs SQL | `5432` |
| MongoDB | Interacciones, LLM y metadata flexible | `27017` |
| Hadoop | HDFS y procesamiento historico local | `9870`, `9000` |

## Publicacion en GitHub

Antes de publicar:

1. Confirmar que no exista archivo `.env`.
2. Confirmar que no haya credenciales reales.
3. Confirmar que `.env.example` solo tenga valores de ejemplo.
4. Subir el repositorio con rama `main`.

Comandos sugeridos:

```bash
git add .
git commit -m "Initial database POC for preventa project"
git remote add origin <URL_DEL_REPOSITORIO>
git push -u origin main
```

## Uso opcional de nube gratuita

PostgreSQL puede conectarse a Neon Free ejecutando los scripts de `postgres/` en orden.

MongoDB puede conectarse a Atlas M0 ejecutando los scripts de `mongodb/` con `mongosh`.

Hadoop se mantiene local para evitar costos o configuraciones cloud pesadas.

## Checklist de entrega

- Repositorio con estructura clara.
- README con instrucciones paso a paso.
- Scripts SQL funcionales.
- Scripts MongoDB funcionales.
- Archivos historicos Hadoop generados.
- Documentacion academica disponible en `docs/`.
- Sin credenciales reales.
- Sin datos de clientes reales.

