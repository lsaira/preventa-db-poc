const dbName = process.env.MONGODB_DB || "preventa_nosql";
const database = db.getSiblingDB(dbName);

database.actividad_interaccion.drop();
database.llm_ejecucion.drop();
database.actividad_metadata.drop();

database.createCollection("actividad_interaccion", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["interaccion_id", "actividad_id", "tipo", "contenido_original", "creado_en"],
      properties: {
        interaccion_id: { bsonType: "string" },
        actividad_id: { bsonType: ["int", "long", "double"] },
        tipo: { enum: ["VOZ", "CHAT", "TEXTO", "EMAIL"] },
        transcripcion_confianza: { bsonType: ["double", "int"] }
      }
    }
  }
});

database.createCollection("llm_ejecucion", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["llm_run_id", "interaccion_id", "modelo", "aprobado_por_usuario"],
      properties: {
        llm_run_id: { bsonType: "string" },
        interaccion_id: { bsonType: "string" },
        aprobado_por_usuario: { bsonType: "bool" }
      }
    }
  }
});

database.createCollection("actividad_metadata", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["actividad_id", "etiquetas", "fuente"],
      properties: {
        actividad_id: { bsonType: ["int", "long", "double"] },
        etiquetas: { bsonType: "array" }
      }
    }
  }
});

print("Colecciones MongoDB creadas en " + dbName);
