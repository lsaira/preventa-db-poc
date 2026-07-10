const dbName = process.env.MONGODB_DB || "preventa_nosql";
const database = db.getSiblingDB(dbName);

print("Interacciones por tipo");
printjson(database.actividad_interaccion.aggregate([
  { $group: { _id: "$tipo", total: { $sum: 1 } } },
  { $sort: { total: -1 } }
]).toArray());

print("Promedio de confianza de transcripcion");
printjson(database.actividad_interaccion.aggregate([
  {
    $group: {
      _id: "$tipo",
      confianza_promedio: { $avg: "$transcripcion_confianza" },
      total: { $sum: 1 }
    }
  },
  { $sort: { confianza_promedio: -1 } }
]).toArray());

print("Propuestas LLM aprobadas vs corregidas");
printjson(database.llm_ejecucion.aggregate([
  { $group: { _id: "$aprobado_por_usuario", total: { $sum: 1 } } }
]).toArray());

print("Actividades por riesgo automatico");
printjson(database.actividad_metadata.aggregate([
  { $group: { _id: "$riesgo", total: { $sum: 1 } } },
  { $sort: { total: -1 } }
]).toArray());

