# Diccionario de datos

## PostgreSQL

| Tabla | Proposito |
| --- | --- |
| `pais` | Catalogo geografico para clientes, canales y organizaciones. |
| `especialidad` | Catalogo de dominios tecnicos de preventa. |
| `canal` | Canal comercial o partner asociado a pais y especialidad. |
| `cliente` | Empresa cliente del proceso comercial. |
| `vendedor` | Ejecutivo comercial propietario de oportunidades. |
| `preventas` | Especialista tecnico asignado a oportunidades y actividades. |
| `organizacion` | Organizacion interna de usuarios. |
| `rol` | Perfil funcional de usuario. |
| `usuario` | Persona que crea, actualiza o ejecuta actividades. |
| `oportunidad` | Negocio potencial con cliente, vendedor y preventa. |
| `actividad` | Tarea, reunion, llamada, demo o avance de preventa. |
| `actividad_evento` | Bitacora historica de acciones sobre una actividad. |
| `actividad_adjunto` | Evidencia o archivo asociado a una actividad. |

## MongoDB

| Coleccion | Proposito |
| --- | --- |
| `actividad_interaccion` | Interacciones de voz, chat, texto o email relacionadas a actividades. |
| `llm_ejecucion` | Resultado de ejecuciones LLM sobre interacciones. |
| `actividad_metadata` | Etiquetas, sentimiento, riesgo y contexto flexible de actividades. |

## Hadoop

| Archivo | Proposito |
| --- | --- |
| `actividades_historicas.csv` | Historico de actividades para KPIs batch. |
| `eventos_historicos.csv` | Historico de eventos por actividad. |
| `interacciones_historicas.json` | Historico de interacciones para conteos y wordcount. |

