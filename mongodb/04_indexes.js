const dbName = process.env.MONGODB_DB || "preventa_nosql";
const database = db.getSiblingDB(dbName);

database.actividad_interaccion.createIndex({ actividad_id: 1 });
database.actividad_interaccion.createIndex({ tipo: 1 });
database.actividad_interaccion.createIndex({ creado_en: -1 });
database.llm_ejecucion.createIndex({ interaccion_id: 1 });
database.llm_ejecucion.createIndex({ aprobado_por_usuario: 1 });
database.actividad_metadata.createIndex({ actividad_id: 1 });
database.actividad_metadata.createIndex({ etiquetas: 1 });

print("Indices MongoDB creados en " + dbName);

