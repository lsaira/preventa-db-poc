const dbName = process.env.MONGODB_DB || "preventa_nosql";
const database = db.getSiblingDB(dbName);
database.actividad_interaccion.deleteMany({});
database.llm_ejecucion.deleteMany({});
database.actividad_metadata.deleteMany({});
database.actividad_interaccion.insertMany([
  {
    "interaccion_id": "INT-0001",
    "actividad_id": 1,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 1, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.93,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 1,
    "creado_en": {
      "$date": "2026-07-01T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0002",
    "actividad_id": 2,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 2, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.96,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 2,
    "creado_en": {
      "$date": "2026-07-01T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0003",
    "actividad_id": 3,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 3, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.79,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 3,
    "creado_en": {
      "$date": "2026-07-01T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0004",
    "actividad_id": 4,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 4, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0004.mp3",
    "transcripcion_confianza": 0.78,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 4,
    "creado_en": {
      "$date": "2026-07-01T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0005",
    "actividad_id": 5,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 5, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.98,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 5,
    "creado_en": {
      "$date": "2026-07-02T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0006",
    "actividad_id": 6,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 6, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.84,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 6,
    "creado_en": {
      "$date": "2026-07-02T03:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0007",
    "actividad_id": 7,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 7, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.82,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 7,
    "creado_en": {
      "$date": "2026-07-02T06:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0008",
    "actividad_id": 8,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 8, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0008.mp3",
    "transcripcion_confianza": 0.88,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 8,
    "creado_en": {
      "$date": "2026-07-02T09:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0009",
    "actividad_id": 9,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 9, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.89,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 9,
    "creado_en": {
      "$date": "2026-07-02T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0010",
    "actividad_id": 10,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 10, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.93,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 10,
    "creado_en": {
      "$date": "2026-07-02T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0011",
    "actividad_id": 11,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 11, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.9,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 11,
    "creado_en": {
      "$date": "2026-07-02T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0012",
    "actividad_id": 12,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 12, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0012.mp3",
    "transcripcion_confianza": 0.89,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 12,
    "creado_en": {
      "$date": "2026-07-02T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0013",
    "actividad_id": 13,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 13, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.93,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 1,
    "creado_en": {
      "$date": "2026-07-03T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0014",
    "actividad_id": 14,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 14, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.83,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 2,
    "creado_en": {
      "$date": "2026-07-03T03:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0015",
    "actividad_id": 15,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 15, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.87,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 3,
    "creado_en": {
      "$date": "2026-07-03T06:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0016",
    "actividad_id": 16,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 16, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0016.mp3",
    "transcripcion_confianza": 0.96,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 4,
    "creado_en": {
      "$date": "2026-07-03T09:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0017",
    "actividad_id": 17,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 17, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.93,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 5,
    "creado_en": {
      "$date": "2026-07-03T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0018",
    "actividad_id": 18,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 18, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.9,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 6,
    "creado_en": {
      "$date": "2026-07-03T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0019",
    "actividad_id": 19,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 19, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.81,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 7,
    "creado_en": {
      "$date": "2026-07-03T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0020",
    "actividad_id": 20,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 20, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0020.mp3",
    "transcripcion_confianza": 0.97,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 8,
    "creado_en": {
      "$date": "2026-07-03T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0021",
    "actividad_id": 21,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 21, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.79,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 9,
    "creado_en": {
      "$date": "2026-07-04T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0022",
    "actividad_id": 22,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 22, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.94,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 10,
    "creado_en": {
      "$date": "2026-07-04T03:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0023",
    "actividad_id": 23,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 23, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.81,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 11,
    "creado_en": {
      "$date": "2026-07-04T06:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0024",
    "actividad_id": 24,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 24, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0024.mp3",
    "transcripcion_confianza": 0.88,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 12,
    "creado_en": {
      "$date": "2026-07-04T09:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0025",
    "actividad_id": 25,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 25, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.92,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 1,
    "creado_en": {
      "$date": "2026-07-04T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0026",
    "actividad_id": 26,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 26, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.89,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 2,
    "creado_en": {
      "$date": "2026-07-04T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0027",
    "actividad_id": 27,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 27, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.78,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 3,
    "creado_en": {
      "$date": "2026-07-04T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0028",
    "actividad_id": 28,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 28, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0028.mp3",
    "transcripcion_confianza": 0.82,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 4,
    "creado_en": {
      "$date": "2026-07-04T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0029",
    "actividad_id": 29,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 29, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.86,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 5,
    "creado_en": {
      "$date": "2026-07-05T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0030",
    "actividad_id": 30,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 30, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.84,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 6,
    "creado_en": {
      "$date": "2026-07-05T03:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0031",
    "actividad_id": 31,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 31, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.8,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 7,
    "creado_en": {
      "$date": "2026-07-05T06:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0032",
    "actividad_id": 32,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 32, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0032.mp3",
    "transcripcion_confianza": 0.8,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 8,
    "creado_en": {
      "$date": "2026-07-05T09:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0033",
    "actividad_id": 33,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 33, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.93,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 9,
    "creado_en": {
      "$date": "2026-07-05T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0034",
    "actividad_id": 34,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 34, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.89,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 10,
    "creado_en": {
      "$date": "2026-07-05T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0035",
    "actividad_id": 35,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 35, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.87,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 11,
    "creado_en": {
      "$date": "2026-07-05T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0036",
    "actividad_id": 36,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 36, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0036.mp3",
    "transcripcion_confianza": 0.79,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 12,
    "creado_en": {
      "$date": "2026-07-05T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0037",
    "actividad_id": 37,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 37, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.93,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 1,
    "creado_en": {
      "$date": "2026-07-06T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0038",
    "actividad_id": 38,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 38, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.98,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 2,
    "creado_en": {
      "$date": "2026-07-06T03:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0039",
    "actividad_id": 39,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 39, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.93,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 3,
    "creado_en": {
      "$date": "2026-07-06T06:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0040",
    "actividad_id": 40,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 40, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0040.mp3",
    "transcripcion_confianza": 0.88,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 4,
    "creado_en": {
      "$date": "2026-07-06T09:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0041",
    "actividad_id": 41,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 41, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.92,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 5,
    "creado_en": {
      "$date": "2026-07-06T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0042",
    "actividad_id": 42,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 42, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.91,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 6,
    "creado_en": {
      "$date": "2026-07-06T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0043",
    "actividad_id": 43,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 43, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.81,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 7,
    "creado_en": {
      "$date": "2026-07-06T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0044",
    "actividad_id": 44,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 44, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0044.mp3",
    "transcripcion_confianza": 0.89,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 8,
    "creado_en": {
      "$date": "2026-07-06T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0045",
    "actividad_id": 45,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 45, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.9,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 9,
    "creado_en": {
      "$date": "2026-07-07T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0046",
    "actividad_id": 46,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 46, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.82,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 10,
    "creado_en": {
      "$date": "2026-07-07T03:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0047",
    "actividad_id": 47,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 47, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.83,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 11,
    "creado_en": {
      "$date": "2026-07-07T06:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0048",
    "actividad_id": 48,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 48, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0048.mp3",
    "transcripcion_confianza": 0.84,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 12,
    "creado_en": {
      "$date": "2026-07-07T09:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0049",
    "actividad_id": 49,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 49, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.85,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 1,
    "creado_en": {
      "$date": "2026-07-07T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0050",
    "actividad_id": 50,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 50, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.84,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 2,
    "creado_en": {
      "$date": "2026-07-07T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0051",
    "actividad_id": 51,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 51, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.97,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 3,
    "creado_en": {
      "$date": "2026-07-07T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0052",
    "actividad_id": 52,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 52, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0052.mp3",
    "transcripcion_confianza": 0.96,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 4,
    "creado_en": {
      "$date": "2026-07-07T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0053",
    "actividad_id": 53,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 53, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.88,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 5,
    "creado_en": {
      "$date": "2026-07-08T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0054",
    "actividad_id": 54,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 54, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.81,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 6,
    "creado_en": {
      "$date": "2026-07-08T03:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0055",
    "actividad_id": 55,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 55, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.96,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 7,
    "creado_en": {
      "$date": "2026-07-08T06:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0056",
    "actividad_id": 56,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 56, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0056.mp3",
    "transcripcion_confianza": 0.95,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 8,
    "creado_en": {
      "$date": "2026-07-08T09:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0057",
    "actividad_id": 57,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 57, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.78,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 9,
    "creado_en": {
      "$date": "2026-07-08T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0058",
    "actividad_id": 58,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 58, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.94,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 10,
    "creado_en": {
      "$date": "2026-07-08T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0059",
    "actividad_id": 59,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 59, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.78,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 11,
    "creado_en": {
      "$date": "2026-07-08T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0060",
    "actividad_id": 60,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 60, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0060.mp3",
    "transcripcion_confianza": 0.95,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 12,
    "creado_en": {
      "$date": "2026-07-08T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0061",
    "actividad_id": 61,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 61, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.9,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 1,
    "creado_en": {
      "$date": "2026-07-09T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0062",
    "actividad_id": 62,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 62, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.97,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 2,
    "creado_en": {
      "$date": "2026-07-09T03:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0063",
    "actividad_id": 63,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 63, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.91,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 3,
    "creado_en": {
      "$date": "2026-07-09T06:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0064",
    "actividad_id": 64,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 64, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0064.mp3",
    "transcripcion_confianza": 0.81,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 4,
    "creado_en": {
      "$date": "2026-07-09T09:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0065",
    "actividad_id": 65,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 65, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.89,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 5,
    "creado_en": {
      "$date": "2026-07-09T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0066",
    "actividad_id": 66,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 66, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.96,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 6,
    "creado_en": {
      "$date": "2026-07-09T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0067",
    "actividad_id": 67,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 67, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.86,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 7,
    "creado_en": {
      "$date": "2026-07-09T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0068",
    "actividad_id": 68,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 68, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0068.mp3",
    "transcripcion_confianza": 0.9,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 8,
    "creado_en": {
      "$date": "2026-07-09T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0069",
    "actividad_id": 69,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 69, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.85,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 9,
    "creado_en": {
      "$date": "2026-07-10T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0070",
    "actividad_id": 70,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 70, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.91,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 10,
    "creado_en": {
      "$date": "2026-07-10T03:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0071",
    "actividad_id": 71,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 71, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.85,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 11,
    "creado_en": {
      "$date": "2026-07-10T06:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0072",
    "actividad_id": 72,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 72, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0072.mp3",
    "transcripcion_confianza": 0.83,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 12,
    "creado_en": {
      "$date": "2026-07-10T09:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0073",
    "actividad_id": 73,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 73, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.78,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 1,
    "creado_en": {
      "$date": "2026-07-10T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0074",
    "actividad_id": 74,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 74, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.96,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 2,
    "creado_en": {
      "$date": "2026-07-10T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0075",
    "actividad_id": 75,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 75, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.9,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 3,
    "creado_en": {
      "$date": "2026-07-10T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0076",
    "actividad_id": 76,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 76, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0076.mp3",
    "transcripcion_confianza": 0.96,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 4,
    "creado_en": {
      "$date": "2026-07-10T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0077",
    "actividad_id": 77,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 77, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.92,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 5,
    "creado_en": {
      "$date": "2026-07-11T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0078",
    "actividad_id": 78,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 78, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.84,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 6,
    "creado_en": {
      "$date": "2026-07-11T03:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0079",
    "actividad_id": 79,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 79, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.79,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 7,
    "creado_en": {
      "$date": "2026-07-11T06:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0080",
    "actividad_id": 80,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 80, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0080.mp3",
    "transcripcion_confianza": 0.97,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 8,
    "creado_en": {
      "$date": "2026-07-11T09:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0081",
    "actividad_id": 81,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 81, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.96,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 9,
    "creado_en": {
      "$date": "2026-07-11T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0082",
    "actividad_id": 82,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 82, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.96,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 10,
    "creado_en": {
      "$date": "2026-07-11T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0083",
    "actividad_id": 83,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 83, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.86,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 11,
    "creado_en": {
      "$date": "2026-07-11T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0084",
    "actividad_id": 84,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 84, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0084.mp3",
    "transcripcion_confianza": 0.9,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 12,
    "creado_en": {
      "$date": "2026-07-11T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0085",
    "actividad_id": 85,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 85, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.93,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 1,
    "creado_en": {
      "$date": "2026-07-12T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0086",
    "actividad_id": 86,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 86, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.85,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 2,
    "creado_en": {
      "$date": "2026-07-12T03:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0087",
    "actividad_id": 87,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 87, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.83,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 3,
    "creado_en": {
      "$date": "2026-07-12T06:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0088",
    "actividad_id": 88,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 88, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0088.mp3",
    "transcripcion_confianza": 0.83,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 4,
    "creado_en": {
      "$date": "2026-07-12T09:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0089",
    "actividad_id": 89,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 89, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.88,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 5,
    "creado_en": {
      "$date": "2026-07-12T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0090",
    "actividad_id": 90,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 90, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.86,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 6,
    "creado_en": {
      "$date": "2026-07-12T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0091",
    "actividad_id": 91,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 91, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.95,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 7,
    "creado_en": {
      "$date": "2026-07-12T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0092",
    "actividad_id": 92,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 92, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0092.mp3",
    "transcripcion_confianza": 0.94,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 8,
    "creado_en": {
      "$date": "2026-07-12T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0093",
    "actividad_id": 93,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 93, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.81,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 9,
    "creado_en": {
      "$date": "2026-07-13T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0094",
    "actividad_id": 94,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 94, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.84,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 10,
    "creado_en": {
      "$date": "2026-07-13T03:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0095",
    "actividad_id": 95,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 95, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.87,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 11,
    "creado_en": {
      "$date": "2026-07-13T06:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0096",
    "actividad_id": 96,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 96, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0096.mp3",
    "transcripcion_confianza": 0.97,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 12,
    "creado_en": {
      "$date": "2026-07-13T09:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0097",
    "actividad_id": 97,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 97, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.95,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 1,
    "creado_en": {
      "$date": "2026-07-13T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0098",
    "actividad_id": 98,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 98, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.87,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 2,
    "creado_en": {
      "$date": "2026-07-13T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0099",
    "actividad_id": 99,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 99, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.94,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 3,
    "creado_en": {
      "$date": "2026-07-13T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0100",
    "actividad_id": 100,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 100, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0100.mp3",
    "transcripcion_confianza": 0.8,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 4,
    "creado_en": {
      "$date": "2026-07-13T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0101",
    "actividad_id": 101,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 101, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.8,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 5,
    "creado_en": {
      "$date": "2026-07-14T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0102",
    "actividad_id": 102,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 102, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.96,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 6,
    "creado_en": {
      "$date": "2026-07-14T03:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0103",
    "actividad_id": 103,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 103, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.82,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 7,
    "creado_en": {
      "$date": "2026-07-14T06:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0104",
    "actividad_id": 104,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 104, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0104.mp3",
    "transcripcion_confianza": 0.95,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 8,
    "creado_en": {
      "$date": "2026-07-14T09:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0105",
    "actividad_id": 105,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 105, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.96,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 9,
    "creado_en": {
      "$date": "2026-07-14T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0106",
    "actividad_id": 106,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 106, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.87,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 10,
    "creado_en": {
      "$date": "2026-07-14T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0107",
    "actividad_id": 107,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 107, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.85,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 11,
    "creado_en": {
      "$date": "2026-07-14T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0108",
    "actividad_id": 108,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 108, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0108.mp3",
    "transcripcion_confianza": 0.79,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 12,
    "creado_en": {
      "$date": "2026-07-14T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0109",
    "actividad_id": 109,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 109, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.79,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 1,
    "creado_en": {
      "$date": "2026-07-15T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0110",
    "actividad_id": 110,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 110, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.97,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 2,
    "creado_en": {
      "$date": "2026-07-15T03:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0111",
    "actividad_id": 111,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 111, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.95,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 3,
    "creado_en": {
      "$date": "2026-07-15T06:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0112",
    "actividad_id": 112,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 112, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0112.mp3",
    "transcripcion_confianza": 0.8,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 4,
    "creado_en": {
      "$date": "2026-07-15T09:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0113",
    "actividad_id": 113,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 113, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.85,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 5,
    "creado_en": {
      "$date": "2026-07-15T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0114",
    "actividad_id": 114,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 114, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.91,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 6,
    "creado_en": {
      "$date": "2026-07-15T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0115",
    "actividad_id": 115,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 115, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.85,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 7,
    "creado_en": {
      "$date": "2026-07-15T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0116",
    "actividad_id": 116,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 116, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0116.mp3",
    "transcripcion_confianza": 0.78,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 8,
    "creado_en": {
      "$date": "2026-07-15T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0117",
    "actividad_id": 117,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 117, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.97,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 9,
    "creado_en": {
      "$date": "2026-07-16T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0118",
    "actividad_id": 118,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 118, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.89,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 10,
    "creado_en": {
      "$date": "2026-07-16T03:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0119",
    "actividad_id": 119,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 119, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.84,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 11,
    "creado_en": {
      "$date": "2026-07-16T06:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0120",
    "actividad_id": 120,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 120, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0120.mp3",
    "transcripcion_confianza": 0.96,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 12,
    "creado_en": {
      "$date": "2026-07-16T09:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0121",
    "actividad_id": 1,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 1, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.85,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 1,
    "creado_en": {
      "$date": "2026-07-16T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0122",
    "actividad_id": 2,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 2, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.98,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 2,
    "creado_en": {
      "$date": "2026-07-16T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0123",
    "actividad_id": 3,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 3, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.92,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 3,
    "creado_en": {
      "$date": "2026-07-16T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0124",
    "actividad_id": 4,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 4, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0124.mp3",
    "transcripcion_confianza": 0.97,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 4,
    "creado_en": {
      "$date": "2026-07-16T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0125",
    "actividad_id": 5,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 5, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.85,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 5,
    "creado_en": {
      "$date": "2026-07-17T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0126",
    "actividad_id": 6,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 6, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.9,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 6,
    "creado_en": {
      "$date": "2026-07-17T03:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0127",
    "actividad_id": 7,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 7, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.94,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 7,
    "creado_en": {
      "$date": "2026-07-17T06:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0128",
    "actividad_id": 8,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 8, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0128.mp3",
    "transcripcion_confianza": 0.89,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 8,
    "creado_en": {
      "$date": "2026-07-17T09:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0129",
    "actividad_id": 9,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 9, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.9,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 9,
    "creado_en": {
      "$date": "2026-07-17T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0130",
    "actividad_id": 10,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 10, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.9,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 10,
    "creado_en": {
      "$date": "2026-07-17T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0131",
    "actividad_id": 11,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 11, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.97,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 11,
    "creado_en": {
      "$date": "2026-07-17T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0132",
    "actividad_id": 12,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 12, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0132.mp3",
    "transcripcion_confianza": 0.96,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 12,
    "creado_en": {
      "$date": "2026-07-17T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0133",
    "actividad_id": 13,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 13, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.87,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 1,
    "creado_en": {
      "$date": "2026-07-18T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0134",
    "actividad_id": 14,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 14, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.85,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 2,
    "creado_en": {
      "$date": "2026-07-18T03:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0135",
    "actividad_id": 15,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 15, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.94,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 3,
    "creado_en": {
      "$date": "2026-07-18T06:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0136",
    "actividad_id": 16,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 16, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0136.mp3",
    "transcripcion_confianza": 0.89,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 4,
    "creado_en": {
      "$date": "2026-07-18T09:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0137",
    "actividad_id": 17,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 17, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.84,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 5,
    "creado_en": {
      "$date": "2026-07-18T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0138",
    "actividad_id": 18,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 18, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.85,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 6,
    "creado_en": {
      "$date": "2026-07-18T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0139",
    "actividad_id": 19,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 19, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.83,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 7,
    "creado_en": {
      "$date": "2026-07-18T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0140",
    "actividad_id": 20,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 20, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0140.mp3",
    "transcripcion_confianza": 0.83,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 8,
    "creado_en": {
      "$date": "2026-07-18T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0141",
    "actividad_id": 21,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 21, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.88,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 9,
    "creado_en": {
      "$date": "2026-07-19T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0142",
    "actividad_id": 22,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 22, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.86,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 10,
    "creado_en": {
      "$date": "2026-07-19T03:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0143",
    "actividad_id": 23,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 23, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.8,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 11,
    "creado_en": {
      "$date": "2026-07-19T06:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0144",
    "actividad_id": 24,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 24, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0144.mp3",
    "transcripcion_confianza": 0.96,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 12,
    "creado_en": {
      "$date": "2026-07-19T09:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0145",
    "actividad_id": 25,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 25, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.84,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 1,
    "creado_en": {
      "$date": "2026-07-19T12:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0146",
    "actividad_id": 26,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 26, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.97,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 2,
    "creado_en": {
      "$date": "2026-07-19T15:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0147",
    "actividad_id": 27,
    "tipo": "EMAIL",
    "origen": "EMAIL_GATEWAY",
    "contenido_original": "Registrar avance de preventa para actividad 27, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.92,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 3,
    "creado_en": {
      "$date": "2026-07-19T18:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0148",
    "actividad_id": 28,
    "tipo": "VOZ",
    "origen": "MOBILE",
    "contenido_original": "Registrar avance de preventa para actividad 28, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": "s3://demo/audio/int-0148.mp3",
    "transcripcion_confianza": 0.97,
    "proveedor_stt": "demo_stt",
    "modelo_stt": "modelo_transcripcion_demo",
    "metadata": {
      "dispositivo": "smartphone",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 4,
    "creado_en": {
      "$date": "2026-07-19T21:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0149",
    "actividad_id": 29,
    "tipo": "CHAT",
    "origen": "WEB",
    "contenido_original": "Registrar avance de preventa para actividad 29, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.92,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 5,
    "creado_en": {
      "$date": "2026-07-20T00:00:00Z"
    }
  },
  {
    "interaccion_id": "INT-0150",
    "actividad_id": 30,
    "tipo": "TEXTO",
    "origen": "TEAMS",
    "contenido_original": "Registrar avance de preventa para actividad 30, revisar propuesta tecnica y proximos pasos con cliente.",
    "idioma": "es",
    "audio_url": null,
    "transcripcion_confianza": 0.97,
    "proveedor_stt": null,
    "modelo_stt": null,
    "metadata": {
      "dispositivo": "browser",
      "app_version": "1.0.0",
      "zona_horaria": "America/Santiago"
    },
    "creado_por": 6,
    "creado_en": {
      "$date": "2026-07-20T03:00:00Z"
    }
  }
]);
database.llm_ejecucion.insertMany([
  {
    "llm_run_id": "LLM-0001",
    "interaccion_id": "INT-0001",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0001",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "BLOQUEADA",
      "prioridad": "MEDIA",
      "avance_pct": 20
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-01T15:00:00Z"
    },
    "tokens": 668,
    "latencia_ms": 801,
    "costo_estimado": 0.0005
  },
  {
    "llm_run_id": "LLM-0002",
    "interaccion_id": "INT-0002",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0002",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "COMPLETADA",
      "prioridad": "CRITICA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-01T18:00:00Z"
    },
    "tokens": 324,
    "latencia_ms": 1793,
    "costo_estimado": 0.0007
  },
  {
    "llm_run_id": "LLM-0003",
    "interaccion_id": "INT-0003",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0003",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "COMPLETADA",
      "prioridad": "MEDIA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-01T21:00:00Z"
    },
    "tokens": 553,
    "latencia_ms": 1290,
    "costo_estimado": 0.0008
  },
  {
    "llm_run_id": "LLM-0004",
    "interaccion_id": "INT-0004",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0004",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "BLOQUEADA",
      "prioridad": "ALTA",
      "avance_pct": 100
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 468,
    "latencia_ms": 812,
    "costo_estimado": 0.0005
  },
  {
    "llm_run_id": "LLM-0005",
    "interaccion_id": "INT-0005",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0005",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "BLOQUEADA",
      "prioridad": "CRITICA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-02T03:00:00Z"
    },
    "tokens": 567,
    "latencia_ms": 1445,
    "costo_estimado": 0.0009
  },
  {
    "llm_run_id": "LLM-0006",
    "interaccion_id": "INT-0006",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0006",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "COMPLETADA",
      "prioridad": "MEDIA",
      "avance_pct": 100
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-02T06:00:00Z"
    },
    "tokens": 285,
    "latencia_ms": 1706,
    "costo_estimado": 0.0012
  },
  {
    "llm_run_id": "LLM-0007",
    "interaccion_id": "INT-0007",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0007",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "EN_CURSO",
      "prioridad": "MEDIA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-02T09:00:00Z"
    },
    "tokens": 654,
    "latencia_ms": 1220,
    "costo_estimado": 0.0012
  },
  {
    "llm_run_id": "LLM-0008",
    "interaccion_id": "INT-0008",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0008",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "EN_CURSO",
      "prioridad": "MEDIA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 740,
    "latencia_ms": 1476,
    "costo_estimado": 0.0006
  },
  {
    "llm_run_id": "LLM-0009",
    "interaccion_id": "INT-0009",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0009",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "COMPLETADA",
      "prioridad": "CRITICA",
      "avance_pct": 100
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-02T15:00:00Z"
    },
    "tokens": 598,
    "latencia_ms": 1215,
    "costo_estimado": 0.0009
  },
  {
    "llm_run_id": "LLM-0010",
    "interaccion_id": "INT-0010",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0010",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "BLOQUEADA",
      "prioridad": "CRITICA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-02T18:00:00Z"
    },
    "tokens": 674,
    "latencia_ms": 1820,
    "costo_estimado": 0.0009
  },
  {
    "llm_run_id": "LLM-0011",
    "interaccion_id": "INT-0011",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0011",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "COMPLETADA",
      "prioridad": "ALTA",
      "avance_pct": 100
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-02T21:00:00Z"
    },
    "tokens": 330,
    "latencia_ms": 1753,
    "costo_estimado": 0.0009
  },
  {
    "llm_run_id": "LLM-0012",
    "interaccion_id": "INT-0012",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0012",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "COMPLETADA",
      "prioridad": "ALTA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 673,
    "latencia_ms": 1776,
    "costo_estimado": 0.0005
  },
  {
    "llm_run_id": "LLM-0013",
    "interaccion_id": "INT-0013",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0013",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "BLOQUEADA",
      "prioridad": "CRITICA",
      "avance_pct": 20
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-03T03:00:00Z"
    },
    "tokens": 581,
    "latencia_ms": 2272,
    "costo_estimado": 0.0013
  },
  {
    "llm_run_id": "LLM-0014",
    "interaccion_id": "INT-0014",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0014",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "COMPLETADA",
      "prioridad": "MEDIA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-03T06:00:00Z"
    },
    "tokens": 606,
    "latencia_ms": 1745,
    "costo_estimado": 0.0005
  },
  {
    "llm_run_id": "LLM-0015",
    "interaccion_id": "INT-0015",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0015",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "BLOQUEADA",
      "prioridad": "CRITICA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-03T09:00:00Z"
    },
    "tokens": 537,
    "latencia_ms": 1417,
    "costo_estimado": 0.0014
  },
  {
    "llm_run_id": "LLM-0016",
    "interaccion_id": "INT-0016",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0016",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "COMPLETADA",
      "prioridad": "MEDIA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 698,
    "latencia_ms": 1799,
    "costo_estimado": 0.0012
  },
  {
    "llm_run_id": "LLM-0017",
    "interaccion_id": "INT-0017",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0017",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "BLOQUEADA",
      "prioridad": "ALTA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-03T15:00:00Z"
    },
    "tokens": 570,
    "latencia_ms": 1510,
    "costo_estimado": 0.0005
  },
  {
    "llm_run_id": "LLM-0018",
    "interaccion_id": "INT-0018",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0018",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "EN_CURSO",
      "prioridad": "MEDIA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-03T18:00:00Z"
    },
    "tokens": 554,
    "latencia_ms": 1835,
    "costo_estimado": 0.0006
  },
  {
    "llm_run_id": "LLM-0019",
    "interaccion_id": "INT-0019",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0019",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "EN_CURSO",
      "prioridad": "CRITICA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-03T21:00:00Z"
    },
    "tokens": 344,
    "latencia_ms": 1159,
    "costo_estimado": 0.0013
  },
  {
    "llm_run_id": "LLM-0020",
    "interaccion_id": "INT-0020",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0020",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "COMPLETADA",
      "prioridad": "ALTA",
      "avance_pct": 100
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 303,
    "latencia_ms": 1057,
    "costo_estimado": 0.0008
  },
  {
    "llm_run_id": "LLM-0021",
    "interaccion_id": "INT-0021",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0021",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "EN_CURSO",
      "prioridad": "CRITICA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-04T03:00:00Z"
    },
    "tokens": 517,
    "latencia_ms": 1800,
    "costo_estimado": 0.0006
  },
  {
    "llm_run_id": "LLM-0022",
    "interaccion_id": "INT-0022",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0022",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "COMPLETADA",
      "prioridad": "MEDIA",
      "avance_pct": 20
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-04T06:00:00Z"
    },
    "tokens": 603,
    "latencia_ms": 1444,
    "costo_estimado": 0.0013
  },
  {
    "llm_run_id": "LLM-0023",
    "interaccion_id": "INT-0023",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0023",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "COMPLETADA",
      "prioridad": "ALTA",
      "avance_pct": 20
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-04T09:00:00Z"
    },
    "tokens": 663,
    "latencia_ms": 1208,
    "costo_estimado": 0.0014
  },
  {
    "llm_run_id": "LLM-0024",
    "interaccion_id": "INT-0024",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0024",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "COMPLETADA",
      "prioridad": "ALTA",
      "avance_pct": 100
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 728,
    "latencia_ms": 2009,
    "costo_estimado": 0.0015
  },
  {
    "llm_run_id": "LLM-0025",
    "interaccion_id": "INT-0025",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0025",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "EN_CURSO",
      "prioridad": "CRITICA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-04T15:00:00Z"
    },
    "tokens": 492,
    "latencia_ms": 1104,
    "costo_estimado": 0.0007
  },
  {
    "llm_run_id": "LLM-0026",
    "interaccion_id": "INT-0026",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0026",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "BLOQUEADA",
      "prioridad": "MEDIA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-04T18:00:00Z"
    },
    "tokens": 742,
    "latencia_ms": 1508,
    "costo_estimado": 0.0012
  },
  {
    "llm_run_id": "LLM-0027",
    "interaccion_id": "INT-0027",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0027",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "COMPLETADA",
      "prioridad": "CRITICA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-04T21:00:00Z"
    },
    "tokens": 477,
    "latencia_ms": 2216,
    "costo_estimado": 0.0013
  },
  {
    "llm_run_id": "LLM-0028",
    "interaccion_id": "INT-0028",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0028",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "COMPLETADA",
      "prioridad": "ALTA",
      "avance_pct": 100
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 399,
    "latencia_ms": 1591,
    "costo_estimado": 0.0005
  },
  {
    "llm_run_id": "LLM-0029",
    "interaccion_id": "INT-0029",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0029",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "EN_CURSO",
      "prioridad": "CRITICA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-05T03:00:00Z"
    },
    "tokens": 494,
    "latencia_ms": 1178,
    "costo_estimado": 0.0011
  },
  {
    "llm_run_id": "LLM-0030",
    "interaccion_id": "INT-0030",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0030",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "EN_CURSO",
      "prioridad": "MEDIA",
      "avance_pct": 20
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-05T06:00:00Z"
    },
    "tokens": 318,
    "latencia_ms": 1205,
    "costo_estimado": 0.0008
  },
  {
    "llm_run_id": "LLM-0031",
    "interaccion_id": "INT-0031",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0031",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "COMPLETADA",
      "prioridad": "MEDIA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-05T09:00:00Z"
    },
    "tokens": 560,
    "latencia_ms": 1331,
    "costo_estimado": 0.0006
  },
  {
    "llm_run_id": "LLM-0032",
    "interaccion_id": "INT-0032",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0032",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "COMPLETADA",
      "prioridad": "MEDIA",
      "avance_pct": 20
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 664,
    "latencia_ms": 1642,
    "costo_estimado": 0.0005
  },
  {
    "llm_run_id": "LLM-0033",
    "interaccion_id": "INT-0033",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0033",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "EN_CURSO",
      "prioridad": "MEDIA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-05T15:00:00Z"
    },
    "tokens": 346,
    "latencia_ms": 938,
    "costo_estimado": 0.0006
  },
  {
    "llm_run_id": "LLM-0034",
    "interaccion_id": "INT-0034",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0034",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "COMPLETADA",
      "prioridad": "CRITICA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-05T18:00:00Z"
    },
    "tokens": 564,
    "latencia_ms": 1510,
    "costo_estimado": 0.0006
  },
  {
    "llm_run_id": "LLM-0035",
    "interaccion_id": "INT-0035",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0035",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "COMPLETADA",
      "prioridad": "CRITICA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-05T21:00:00Z"
    },
    "tokens": 575,
    "latencia_ms": 1036,
    "costo_estimado": 0.0009
  },
  {
    "llm_run_id": "LLM-0036",
    "interaccion_id": "INT-0036",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0036",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "BLOQUEADA",
      "prioridad": "CRITICA",
      "avance_pct": 20
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 469,
    "latencia_ms": 2265,
    "costo_estimado": 0.0014
  },
  {
    "llm_run_id": "LLM-0037",
    "interaccion_id": "INT-0037",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0037",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "PLANIFICADA",
      "prioridad": "MEDIA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-06T03:00:00Z"
    },
    "tokens": 594,
    "latencia_ms": 1350,
    "costo_estimado": 0.0014
  },
  {
    "llm_run_id": "LLM-0038",
    "interaccion_id": "INT-0038",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0038",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "PLANIFICADA",
      "prioridad": "ALTA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-06T06:00:00Z"
    },
    "tokens": 285,
    "latencia_ms": 1381,
    "costo_estimado": 0.001
  },
  {
    "llm_run_id": "LLM-0039",
    "interaccion_id": "INT-0039",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0039",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "EN_CURSO",
      "prioridad": "MEDIA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-06T09:00:00Z"
    },
    "tokens": 455,
    "latencia_ms": 1480,
    "costo_estimado": 0.0006
  },
  {
    "llm_run_id": "LLM-0040",
    "interaccion_id": "INT-0040",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0040",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "EN_CURSO",
      "prioridad": "MEDIA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 608,
    "latencia_ms": 1393,
    "costo_estimado": 0.0015
  },
  {
    "llm_run_id": "LLM-0041",
    "interaccion_id": "INT-0041",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0041",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "PLANIFICADA",
      "prioridad": "CRITICA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-06T15:00:00Z"
    },
    "tokens": 338,
    "latencia_ms": 1672,
    "costo_estimado": 0.0012
  },
  {
    "llm_run_id": "LLM-0042",
    "interaccion_id": "INT-0042",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0042",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "COMPLETADA",
      "prioridad": "MEDIA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-06T18:00:00Z"
    },
    "tokens": 403,
    "latencia_ms": 2295,
    "costo_estimado": 0.0011
  },
  {
    "llm_run_id": "LLM-0043",
    "interaccion_id": "INT-0043",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0043",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "COMPLETADA",
      "prioridad": "CRITICA",
      "avance_pct": 20
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-06T21:00:00Z"
    },
    "tokens": 393,
    "latencia_ms": 1034,
    "costo_estimado": 0.0009
  },
  {
    "llm_run_id": "LLM-0044",
    "interaccion_id": "INT-0044",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0044",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "PLANIFICADA",
      "prioridad": "ALTA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 614,
    "latencia_ms": 1231,
    "costo_estimado": 0.0008
  },
  {
    "llm_run_id": "LLM-0045",
    "interaccion_id": "INT-0045",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0045",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "BLOQUEADA",
      "prioridad": "MEDIA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-07T03:00:00Z"
    },
    "tokens": 298,
    "latencia_ms": 1121,
    "costo_estimado": 0.0009
  },
  {
    "llm_run_id": "LLM-0046",
    "interaccion_id": "INT-0046",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0046",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "EN_CURSO",
      "prioridad": "CRITICA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-07T06:00:00Z"
    },
    "tokens": 605,
    "latencia_ms": 1010,
    "costo_estimado": 0.0013
  },
  {
    "llm_run_id": "LLM-0047",
    "interaccion_id": "INT-0047",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0047",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "EN_CURSO",
      "prioridad": "ALTA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-07T09:00:00Z"
    },
    "tokens": 765,
    "latencia_ms": 1704,
    "costo_estimado": 0.0015
  },
  {
    "llm_run_id": "LLM-0048",
    "interaccion_id": "INT-0048",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0048",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "EN_CURSO",
      "prioridad": "ALTA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 538,
    "latencia_ms": 2070,
    "costo_estimado": 0.0012
  },
  {
    "llm_run_id": "LLM-0049",
    "interaccion_id": "INT-0049",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0049",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "PLANIFICADA",
      "prioridad": "ALTA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-07T15:00:00Z"
    },
    "tokens": 748,
    "latencia_ms": 2163,
    "costo_estimado": 0.0007
  },
  {
    "llm_run_id": "LLM-0050",
    "interaccion_id": "INT-0050",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0050",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "EN_CURSO",
      "prioridad": "ALTA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-07T18:00:00Z"
    },
    "tokens": 710,
    "latencia_ms": 1319,
    "costo_estimado": 0.0014
  },
  {
    "llm_run_id": "LLM-0051",
    "interaccion_id": "INT-0051",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0051",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "COMPLETADA",
      "prioridad": "MEDIA",
      "avance_pct": 20
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-07T21:00:00Z"
    },
    "tokens": 738,
    "latencia_ms": 1429,
    "costo_estimado": 0.0005
  },
  {
    "llm_run_id": "LLM-0052",
    "interaccion_id": "INT-0052",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0052",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "PLANIFICADA",
      "prioridad": "ALTA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 462,
    "latencia_ms": 1609,
    "costo_estimado": 0.0006
  },
  {
    "llm_run_id": "LLM-0053",
    "interaccion_id": "INT-0053",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0053",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "EN_CURSO",
      "prioridad": "ALTA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-08T03:00:00Z"
    },
    "tokens": 562,
    "latencia_ms": 2197,
    "costo_estimado": 0.0011
  },
  {
    "llm_run_id": "LLM-0054",
    "interaccion_id": "INT-0054",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0054",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "BLOQUEADA",
      "prioridad": "MEDIA",
      "avance_pct": 100
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-08T06:00:00Z"
    },
    "tokens": 669,
    "latencia_ms": 2071,
    "costo_estimado": 0.001
  },
  {
    "llm_run_id": "LLM-0055",
    "interaccion_id": "INT-0055",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0055",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "COMPLETADA",
      "prioridad": "ALTA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-08T09:00:00Z"
    },
    "tokens": 554,
    "latencia_ms": 2305,
    "costo_estimado": 0.0012
  },
  {
    "llm_run_id": "LLM-0056",
    "interaccion_id": "INT-0056",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0056",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "BLOQUEADA",
      "prioridad": "ALTA",
      "avance_pct": 20
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 405,
    "latencia_ms": 1490,
    "costo_estimado": 0.0007
  },
  {
    "llm_run_id": "LLM-0057",
    "interaccion_id": "INT-0057",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0057",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "EN_CURSO",
      "prioridad": "CRITICA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-08T15:00:00Z"
    },
    "tokens": 511,
    "latencia_ms": 987,
    "costo_estimado": 0.0013
  },
  {
    "llm_run_id": "LLM-0058",
    "interaccion_id": "INT-0058",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0058",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "BLOQUEADA",
      "prioridad": "CRITICA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-08T18:00:00Z"
    },
    "tokens": 294,
    "latencia_ms": 2030,
    "costo_estimado": 0.0008
  },
  {
    "llm_run_id": "LLM-0059",
    "interaccion_id": "INT-0059",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0059",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "EN_CURSO",
      "prioridad": "MEDIA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-08T21:00:00Z"
    },
    "tokens": 404,
    "latencia_ms": 1455,
    "costo_estimado": 0.0014
  },
  {
    "llm_run_id": "LLM-0060",
    "interaccion_id": "INT-0060",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0060",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "PLANIFICADA",
      "prioridad": "ALTA",
      "avance_pct": 20
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 671,
    "latencia_ms": 1304,
    "costo_estimado": 0.0007
  },
  {
    "llm_run_id": "LLM-0061",
    "interaccion_id": "INT-0061",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0061",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "EN_CURSO",
      "prioridad": "ALTA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-09T03:00:00Z"
    },
    "tokens": 764,
    "latencia_ms": 1836,
    "costo_estimado": 0.0005
  },
  {
    "llm_run_id": "LLM-0062",
    "interaccion_id": "INT-0062",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0062",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "PLANIFICADA",
      "prioridad": "ALTA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-09T06:00:00Z"
    },
    "tokens": 376,
    "latencia_ms": 2227,
    "costo_estimado": 0.0014
  },
  {
    "llm_run_id": "LLM-0063",
    "interaccion_id": "INT-0063",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0063",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "EN_CURSO",
      "prioridad": "MEDIA",
      "avance_pct": 20
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-09T09:00:00Z"
    },
    "tokens": 303,
    "latencia_ms": 1750,
    "costo_estimado": 0.0005
  },
  {
    "llm_run_id": "LLM-0064",
    "interaccion_id": "INT-0064",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0064",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "BLOQUEADA",
      "prioridad": "CRITICA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 363,
    "latencia_ms": 1641,
    "costo_estimado": 0.001
  },
  {
    "llm_run_id": "LLM-0065",
    "interaccion_id": "INT-0065",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0065",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "EN_CURSO",
      "prioridad": "CRITICA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-09T15:00:00Z"
    },
    "tokens": 612,
    "latencia_ms": 948,
    "costo_estimado": 0.0005
  },
  {
    "llm_run_id": "LLM-0066",
    "interaccion_id": "INT-0066",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0066",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "PLANIFICADA",
      "prioridad": "MEDIA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-09T18:00:00Z"
    },
    "tokens": 503,
    "latencia_ms": 1211,
    "costo_estimado": 0.0005
  },
  {
    "llm_run_id": "LLM-0067",
    "interaccion_id": "INT-0067",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0067",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "COMPLETADA",
      "prioridad": "MEDIA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-09T21:00:00Z"
    },
    "tokens": 729,
    "latencia_ms": 938,
    "costo_estimado": 0.001
  },
  {
    "llm_run_id": "LLM-0068",
    "interaccion_id": "INT-0068",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0068",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "EN_CURSO",
      "prioridad": "CRITICA",
      "avance_pct": 20
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 553,
    "latencia_ms": 2268,
    "costo_estimado": 0.001
  },
  {
    "llm_run_id": "LLM-0069",
    "interaccion_id": "INT-0069",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0069",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "BLOQUEADA",
      "prioridad": "CRITICA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-10T03:00:00Z"
    },
    "tokens": 678,
    "latencia_ms": 1235,
    "costo_estimado": 0.0014
  },
  {
    "llm_run_id": "LLM-0070",
    "interaccion_id": "INT-0070",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0070",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "BLOQUEADA",
      "prioridad": "MEDIA",
      "avance_pct": 20
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-10T06:00:00Z"
    },
    "tokens": 767,
    "latencia_ms": 1120,
    "costo_estimado": 0.0005
  },
  {
    "llm_run_id": "LLM-0071",
    "interaccion_id": "INT-0071",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0071",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "BLOQUEADA",
      "prioridad": "ALTA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-10T09:00:00Z"
    },
    "tokens": 587,
    "latencia_ms": 1196,
    "costo_estimado": 0.0014
  },
  {
    "llm_run_id": "LLM-0072",
    "interaccion_id": "INT-0072",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0072",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "PLANIFICADA",
      "prioridad": "ALTA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 324,
    "latencia_ms": 1093,
    "costo_estimado": 0.0009
  },
  {
    "llm_run_id": "LLM-0073",
    "interaccion_id": "INT-0073",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0073",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "EN_CURSO",
      "prioridad": "MEDIA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-10T15:00:00Z"
    },
    "tokens": 375,
    "latencia_ms": 1266,
    "costo_estimado": 0.0011
  },
  {
    "llm_run_id": "LLM-0074",
    "interaccion_id": "INT-0074",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0074",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "COMPLETADA",
      "prioridad": "ALTA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-10T18:00:00Z"
    },
    "tokens": 509,
    "latencia_ms": 2243,
    "costo_estimado": 0.0009
  },
  {
    "llm_run_id": "LLM-0075",
    "interaccion_id": "INT-0075",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0075",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "COMPLETADA",
      "prioridad": "MEDIA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-10T21:00:00Z"
    },
    "tokens": 757,
    "latencia_ms": 1592,
    "costo_estimado": 0.001
  },
  {
    "llm_run_id": "LLM-0076",
    "interaccion_id": "INT-0076",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0076",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "COMPLETADA",
      "prioridad": "CRITICA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 378,
    "latencia_ms": 2203,
    "costo_estimado": 0.0015
  },
  {
    "llm_run_id": "LLM-0077",
    "interaccion_id": "INT-0077",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0077",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "PLANIFICADA",
      "prioridad": "MEDIA",
      "avance_pct": 20
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-11T03:00:00Z"
    },
    "tokens": 591,
    "latencia_ms": 2265,
    "costo_estimado": 0.0004
  },
  {
    "llm_run_id": "LLM-0078",
    "interaccion_id": "INT-0078",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0078",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "BLOQUEADA",
      "prioridad": "MEDIA",
      "avance_pct": 100
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-11T06:00:00Z"
    },
    "tokens": 462,
    "latencia_ms": 2231,
    "costo_estimado": 0.0004
  },
  {
    "llm_run_id": "LLM-0079",
    "interaccion_id": "INT-0079",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0079",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "EN_CURSO",
      "prioridad": "MEDIA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-11T09:00:00Z"
    },
    "tokens": 293,
    "latencia_ms": 1658,
    "costo_estimado": 0.0005
  },
  {
    "llm_run_id": "LLM-0080",
    "interaccion_id": "INT-0080",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0080",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "PLANIFICADA",
      "prioridad": "MEDIA",
      "avance_pct": 100
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 655,
    "latencia_ms": 1054,
    "costo_estimado": 0.0013
  },
  {
    "llm_run_id": "LLM-0081",
    "interaccion_id": "INT-0081",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0081",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "EN_CURSO",
      "prioridad": "ALTA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-11T15:00:00Z"
    },
    "tokens": 643,
    "latencia_ms": 1099,
    "costo_estimado": 0.001
  },
  {
    "llm_run_id": "LLM-0082",
    "interaccion_id": "INT-0082",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0082",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "EN_CURSO",
      "prioridad": "CRITICA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-11T18:00:00Z"
    },
    "tokens": 524,
    "latencia_ms": 1562,
    "costo_estimado": 0.0008
  },
  {
    "llm_run_id": "LLM-0083",
    "interaccion_id": "INT-0083",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0083",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "PLANIFICADA",
      "prioridad": "ALTA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-11T21:00:00Z"
    },
    "tokens": 543,
    "latencia_ms": 1943,
    "costo_estimado": 0.0008
  },
  {
    "llm_run_id": "LLM-0084",
    "interaccion_id": "INT-0084",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0084",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "BLOQUEADA",
      "prioridad": "ALTA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 450,
    "latencia_ms": 2214,
    "costo_estimado": 0.0012
  },
  {
    "llm_run_id": "LLM-0085",
    "interaccion_id": "INT-0085",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0085",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "BLOQUEADA",
      "prioridad": "CRITICA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-12T03:00:00Z"
    },
    "tokens": 652,
    "latencia_ms": 1285,
    "costo_estimado": 0.0008
  },
  {
    "llm_run_id": "LLM-0086",
    "interaccion_id": "INT-0086",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0086",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "BLOQUEADA",
      "prioridad": "ALTA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-12T06:00:00Z"
    },
    "tokens": 502,
    "latencia_ms": 880,
    "costo_estimado": 0.0013
  },
  {
    "llm_run_id": "LLM-0087",
    "interaccion_id": "INT-0087",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0087",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "PLANIFICADA",
      "prioridad": "CRITICA",
      "avance_pct": 20
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-12T09:00:00Z"
    },
    "tokens": 716,
    "latencia_ms": 1960,
    "costo_estimado": 0.0006
  },
  {
    "llm_run_id": "LLM-0088",
    "interaccion_id": "INT-0088",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0088",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "COMPLETADA",
      "prioridad": "CRITICA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 703,
    "latencia_ms": 987,
    "costo_estimado": 0.0011
  },
  {
    "llm_run_id": "LLM-0089",
    "interaccion_id": "INT-0089",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0089",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "EN_CURSO",
      "prioridad": "CRITICA",
      "avance_pct": 20
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-12T15:00:00Z"
    },
    "tokens": 699,
    "latencia_ms": 2028,
    "costo_estimado": 0.0008
  },
  {
    "llm_run_id": "LLM-0090",
    "interaccion_id": "INT-0090",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0090",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "COMPLETADA",
      "prioridad": "MEDIA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-12T18:00:00Z"
    },
    "tokens": 716,
    "latencia_ms": 1705,
    "costo_estimado": 0.0008
  },
  {
    "llm_run_id": "LLM-0091",
    "interaccion_id": "INT-0091",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0091",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "PLANIFICADA",
      "prioridad": "MEDIA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-12T21:00:00Z"
    },
    "tokens": 710,
    "latencia_ms": 1467,
    "costo_estimado": 0.0015
  },
  {
    "llm_run_id": "LLM-0092",
    "interaccion_id": "INT-0092",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0092",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "EN_CURSO",
      "prioridad": "CRITICA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 736,
    "latencia_ms": 1338,
    "costo_estimado": 0.0004
  },
  {
    "llm_run_id": "LLM-0093",
    "interaccion_id": "INT-0093",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0093",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "PLANIFICADA",
      "prioridad": "MEDIA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-13T03:00:00Z"
    },
    "tokens": 542,
    "latencia_ms": 985,
    "costo_estimado": 0.0013
  },
  {
    "llm_run_id": "LLM-0094",
    "interaccion_id": "INT-0094",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0094",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Seguimiento",
      "estado": "BLOQUEADA",
      "prioridad": "MEDIA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-13T06:00:00Z"
    },
    "tokens": 523,
    "latencia_ms": 1136,
    "costo_estimado": 0.0014
  },
  {
    "llm_run_id": "LLM-0095",
    "interaccion_id": "INT-0095",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0095",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Llamada",
      "estado": "PLANIFICADA",
      "prioridad": "MEDIA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-13T09:00:00Z"
    },
    "tokens": 485,
    "latencia_ms": 1484,
    "costo_estimado": 0.0008
  },
  {
    "llm_run_id": "LLM-0096",
    "interaccion_id": "INT-0096",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0096",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "EN_CURSO",
      "prioridad": "ALTA",
      "avance_pct": 80
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 332,
    "latencia_ms": 2002,
    "costo_estimado": 0.0011
  },
  {
    "llm_run_id": "LLM-0097",
    "interaccion_id": "INT-0097",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0097",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "BLOQUEADA",
      "prioridad": "MEDIA",
      "avance_pct": 20
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-13T15:00:00Z"
    },
    "tokens": 318,
    "latencia_ms": 2253,
    "costo_estimado": 0.0011
  },
  {
    "llm_run_id": "LLM-0098",
    "interaccion_id": "INT-0098",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0098",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "BLOQUEADA",
      "prioridad": "CRITICA",
      "avance_pct": 60
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-13T18:00:00Z"
    },
    "tokens": 521,
    "latencia_ms": 2049,
    "costo_estimado": 0.0004
  },
  {
    "llm_run_id": "LLM-0099",
    "interaccion_id": "INT-0099",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0099",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Demo",
      "estado": "PLANIFICADA",
      "prioridad": "CRITICA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": true,
    "aprobado_en": {
      "$date": "2026-07-13T21:00:00Z"
    },
    "tokens": 536,
    "latencia_ms": 1441,
    "costo_estimado": 0.0014
  },
  {
    "llm_run_id": "LLM-0100",
    "interaccion_id": "INT-0100",
    "modelo": "gpt-demo",
    "prompt_version": "v1.0",
    "input": "Texto original de interaccion INT-0100",
    "output": "Campos sugeridos para actividad de preventa",
    "campos_propuestos": {
      "tipo_actividad": "Reunion",
      "estado": "EN_CURSO",
      "prioridad": "CRITICA",
      "avance_pct": 40
    },
    "aprobado_por_usuario": false,
    "aprobado_en": null,
    "tokens": 767,
    "latencia_ms": 1172,
    "costo_estimado": 0.0015
  }
]);
database.actividad_metadata.insertMany([
  {
    "actividad_id": 1,
    "etiquetas": [
      "automatizacion",
      "itsm",
      "seguridad"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "demo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 2,
    "etiquetas": [
      "seguimiento",
      "demo",
      "itsm"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "propuesta",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 3,
    "etiquetas": [
      "automatizacion",
      "seguridad",
      "cloud"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 4,
    "etiquetas": [
      "seguridad",
      "cloud",
      "cliente_banca"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "demo",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 5,
    "etiquetas": [
      "seguimiento",
      "itsm",
      "observabilidad"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 6,
    "etiquetas": [
      "cliente_banca",
      "observabilidad",
      "seguimiento"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 7,
    "etiquetas": [
      "cloud",
      "demo",
      "automatizacion"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 8,
    "etiquetas": [
      "demo",
      "cloud",
      "itsm"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 9,
    "etiquetas": [
      "cliente_banca",
      "cloud",
      "automatizacion"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 10,
    "etiquetas": [
      "cloud",
      "seguridad",
      "observabilidad"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "demo",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 11,
    "etiquetas": [
      "seguridad",
      "automatizacion",
      "seguimiento"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 12,
    "etiquetas": [
      "cloud",
      "automatizacion",
      "cliente_banca"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 13,
    "etiquetas": [
      "observabilidad",
      "seguimiento",
      "seguridad"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "demo",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 14,
    "etiquetas": [
      "seguimiento",
      "itsm",
      "demo"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "bloqueo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 15,
    "etiquetas": [
      "cloud",
      "automatizacion",
      "cliente_banca"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "propuesta",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 16,
    "etiquetas": [
      "cloud",
      "cliente_banca",
      "seguimiento"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "demo",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 17,
    "etiquetas": [
      "automatizacion",
      "cliente_banca",
      "seguimiento"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 18,
    "etiquetas": [
      "cliente_banca",
      "cloud",
      "seguridad"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "bloqueo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 19,
    "etiquetas": [
      "itsm",
      "cloud",
      "automatizacion"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 20,
    "etiquetas": [
      "seguimiento",
      "automatizacion",
      "demo"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 21,
    "etiquetas": [
      "cliente_banca",
      "demo",
      "seguimiento"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 22,
    "etiquetas": [
      "observabilidad",
      "itsm",
      "cloud"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 23,
    "etiquetas": [
      "seguridad",
      "itsm",
      "demo"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 24,
    "etiquetas": [
      "cliente_banca",
      "seguimiento",
      "seguridad"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "propuesta",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 25,
    "etiquetas": [
      "automatizacion",
      "itsm",
      "observabilidad"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "propuesta",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 26,
    "etiquetas": [
      "seguridad",
      "cloud",
      "automatizacion"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "propuesta",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 27,
    "etiquetas": [
      "demo",
      "cliente_banca",
      "automatizacion"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 28,
    "etiquetas": [
      "observabilidad",
      "cliente_banca",
      "seguimiento"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 29,
    "etiquetas": [
      "observabilidad",
      "demo",
      "cloud"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 30,
    "etiquetas": [
      "itsm",
      "cloud",
      "automatizacion"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "propuesta",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 31,
    "etiquetas": [
      "itsm",
      "automatizacion",
      "cliente_banca"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 32,
    "etiquetas": [
      "seguimiento",
      "seguridad",
      "itsm"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "bloqueo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 33,
    "etiquetas": [
      "automatizacion",
      "itsm",
      "cloud"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 34,
    "etiquetas": [
      "seguimiento",
      "cliente_banca",
      "automatizacion"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "bloqueo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 35,
    "etiquetas": [
      "observabilidad",
      "automatizacion",
      "cloud"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "propuesta",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 36,
    "etiquetas": [
      "cloud",
      "demo",
      "seguimiento"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "propuesta",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 37,
    "etiquetas": [
      "seguimiento",
      "demo",
      "cliente_banca"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 38,
    "etiquetas": [
      "cloud",
      "itsm",
      "observabilidad"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "propuesta",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 39,
    "etiquetas": [
      "cloud",
      "cliente_banca",
      "observabilidad"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "bloqueo",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 40,
    "etiquetas": [
      "observabilidad",
      "itsm",
      "demo"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "bloqueo",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 41,
    "etiquetas": [
      "itsm",
      "seguridad",
      "observabilidad"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 42,
    "etiquetas": [
      "cliente_banca",
      "observabilidad",
      "cloud"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "propuesta",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 43,
    "etiquetas": [
      "observabilidad",
      "seguimiento",
      "demo"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "bloqueo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 44,
    "etiquetas": [
      "cliente_banca",
      "itsm",
      "cloud"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "propuesta",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 45,
    "etiquetas": [
      "itsm",
      "seguimiento",
      "cloud"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "demo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 46,
    "etiquetas": [
      "demo",
      "seguridad",
      "seguimiento"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 47,
    "etiquetas": [
      "itsm",
      "cloud",
      "seguimiento"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 48,
    "etiquetas": [
      "automatizacion",
      "demo",
      "seguridad"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "demo",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 49,
    "etiquetas": [
      "automatizacion",
      "demo",
      "cliente_banca"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "bloqueo",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 50,
    "etiquetas": [
      "seguimiento",
      "cloud",
      "demo"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 51,
    "etiquetas": [
      "observabilidad",
      "automatizacion",
      "seguridad"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "demo",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 52,
    "etiquetas": [
      "automatizacion",
      "demo",
      "seguimiento"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 53,
    "etiquetas": [
      "itsm",
      "automatizacion",
      "cliente_banca"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 54,
    "etiquetas": [
      "observabilidad",
      "itsm",
      "demo"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 55,
    "etiquetas": [
      "observabilidad",
      "demo",
      "cloud"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 56,
    "etiquetas": [
      "seguridad",
      "observabilidad",
      "itsm"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "propuesta",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 57,
    "etiquetas": [
      "demo",
      "itsm",
      "seguimiento"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "propuesta",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 58,
    "etiquetas": [
      "seguridad",
      "cloud",
      "cliente_banca"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 59,
    "etiquetas": [
      "automatizacion",
      "demo",
      "cliente_banca"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "propuesta",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 60,
    "etiquetas": [
      "seguridad",
      "automatizacion",
      "observabilidad"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 61,
    "etiquetas": [
      "cloud",
      "automatizacion",
      "observabilidad"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "bloqueo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 62,
    "etiquetas": [
      "cloud",
      "cliente_banca",
      "seguridad"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "demo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 63,
    "etiquetas": [
      "cliente_banca",
      "demo",
      "cloud"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "bloqueo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 64,
    "etiquetas": [
      "cliente_banca",
      "automatizacion",
      "demo"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 65,
    "etiquetas": [
      "observabilidad",
      "seguimiento",
      "automatizacion"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 66,
    "etiquetas": [
      "seguridad",
      "cliente_banca",
      "seguimiento"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "bloqueo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 67,
    "etiquetas": [
      "demo",
      "cloud",
      "automatizacion"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 68,
    "etiquetas": [
      "automatizacion",
      "seguridad",
      "demo"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "propuesta",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 69,
    "etiquetas": [
      "seguimiento",
      "observabilidad",
      "itsm"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "demo",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 70,
    "etiquetas": [
      "demo",
      "observabilidad",
      "itsm"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 71,
    "etiquetas": [
      "cliente_banca",
      "seguimiento",
      "itsm"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 72,
    "etiquetas": [
      "cloud",
      "automatizacion",
      "itsm"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 73,
    "etiquetas": [
      "seguimiento",
      "itsm",
      "demo"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 74,
    "etiquetas": [
      "cloud",
      "demo",
      "cliente_banca"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "demo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 75,
    "etiquetas": [
      "seguridad",
      "cliente_banca",
      "automatizacion"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 76,
    "etiquetas": [
      "itsm",
      "demo",
      "cliente_banca"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "propuesta",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 77,
    "etiquetas": [
      "cliente_banca",
      "demo",
      "cloud"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "propuesta",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 78,
    "etiquetas": [
      "demo",
      "observabilidad",
      "seguridad"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 79,
    "etiquetas": [
      "cloud",
      "seguimiento",
      "automatizacion"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 80,
    "etiquetas": [
      "seguimiento",
      "automatizacion",
      "observabilidad"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 81,
    "etiquetas": [
      "automatizacion",
      "seguimiento",
      "itsm"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 82,
    "etiquetas": [
      "automatizacion",
      "cliente_banca",
      "observabilidad"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "demo",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 83,
    "etiquetas": [
      "demo",
      "itsm",
      "automatizacion"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 84,
    "etiquetas": [
      "cliente_banca",
      "automatizacion",
      "itsm"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "propuesta",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 85,
    "etiquetas": [
      "seguimiento",
      "demo",
      "seguridad"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "propuesta",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 86,
    "etiquetas": [
      "cloud",
      "seguimiento",
      "automatizacion"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "demo",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 87,
    "etiquetas": [
      "demo",
      "observabilidad",
      "seguimiento"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 88,
    "etiquetas": [
      "observabilidad",
      "automatizacion",
      "cliente_banca"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 89,
    "etiquetas": [
      "seguimiento",
      "demo",
      "itsm"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 90,
    "etiquetas": [
      "demo",
      "automatizacion",
      "seguimiento"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "propuesta",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 91,
    "etiquetas": [
      "demo",
      "itsm",
      "seguimiento"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "propuesta",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 92,
    "etiquetas": [
      "seguimiento",
      "automatizacion",
      "seguridad"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 93,
    "etiquetas": [
      "demo",
      "cliente_banca",
      "seguimiento"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "demo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 94,
    "etiquetas": [
      "itsm",
      "seguimiento",
      "cliente_banca"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "bloqueo",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 95,
    "etiquetas": [
      "cloud",
      "observabilidad",
      "automatizacion"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "propuesta",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 96,
    "etiquetas": [
      "seguridad",
      "cloud",
      "cliente_banca"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "bloqueo",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 97,
    "etiquetas": [
      "itsm",
      "observabilidad",
      "seguridad"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 98,
    "etiquetas": [
      "cloud",
      "demo",
      "seguridad"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "demo",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 99,
    "etiquetas": [
      "automatizacion",
      "itsm",
      "cloud"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 100,
    "etiquetas": [
      "cloud",
      "seguridad",
      "automatizacion"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 101,
    "etiquetas": [
      "seguimiento",
      "demo",
      "automatizacion"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 102,
    "etiquetas": [
      "itsm",
      "automatizacion",
      "cloud"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "bloqueo",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 103,
    "etiquetas": [
      "itsm",
      "demo",
      "cliente_banca"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 104,
    "etiquetas": [
      "cloud",
      "cliente_banca",
      "observabilidad"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "bloqueo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 105,
    "etiquetas": [
      "cloud",
      "observabilidad",
      "demo"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "demo",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 106,
    "etiquetas": [
      "itsm",
      "seguridad",
      "automatizacion"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "propuesta",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 107,
    "etiquetas": [
      "itsm",
      "cliente_banca",
      "demo"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "demo",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 108,
    "etiquetas": [
      "demo",
      "itsm",
      "seguimiento"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "demo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 109,
    "etiquetas": [
      "demo",
      "cloud",
      "observabilidad"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "demo",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 110,
    "etiquetas": [
      "seguimiento",
      "cloud",
      "seguridad"
    ],
    "sentimiento": "preocupado",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 111,
    "etiquetas": [
      "cloud",
      "cliente_banca",
      "demo"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "bloqueo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 112,
    "etiquetas": [
      "seguimiento",
      "cliente_banca",
      "automatizacion"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "bloqueo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 113,
    "etiquetas": [
      "seguimiento",
      "cliente_banca",
      "seguridad"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "demo",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 114,
    "etiquetas": [
      "itsm",
      "observabilidad",
      "automatizacion"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "demo",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 115,
    "etiquetas": [
      "cliente_banca",
      "automatizacion",
      "cloud"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "seguimiento_tecnico",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": true
    }
  },
  {
    "actividad_id": 116,
    "etiquetas": [
      "demo",
      "cloud",
      "cliente_banca"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "alto",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 117,
    "etiquetas": [
      "itsm",
      "demo",
      "automatizacion"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "levantamiento",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": true,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 118,
    "etiquetas": [
      "seguridad",
      "cliente_banca",
      "demo"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "demo",
    "riesgo": "medio",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 119,
    "etiquetas": [
      "cliente_banca",
      "demo",
      "cloud"
    ],
    "sentimiento": "neutral",
    "clasificacion_automatica": "demo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": false,
      "requiere_arquitectura": false,
      "requiere_cotizacion": false
    }
  },
  {
    "actividad_id": 120,
    "etiquetas": [
      "automatizacion",
      "cliente_banca",
      "seguimiento"
    ],
    "sentimiento": "positivo",
    "clasificacion_automatica": "bloqueo",
    "riesgo": "bajo",
    "fuente": "analisis_ia",
    "contexto_adicional": {
      "requiere_demo": true,
      "requiere_arquitectura": true,
      "requiere_cotizacion": true
    }
  }
]);
print("Datos MongoDB cargados en " + dbName);
