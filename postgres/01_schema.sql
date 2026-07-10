DROP TABLE IF EXISTS actividad_adjunto CASCADE;
DROP TABLE IF EXISTS actividad_evento CASCADE;
DROP TABLE IF EXISTS actividad CASCADE;
DROP TABLE IF EXISTS oportunidad CASCADE;
DROP TABLE IF EXISTS usuario CASCADE;
DROP TABLE IF EXISTS rol CASCADE;
DROP TABLE IF EXISTS organizacion CASCADE;
DROP TABLE IF EXISTS preventas CASCADE;
DROP TABLE IF EXISTS vendedor CASCADE;
DROP TABLE IF EXISTS cliente CASCADE;
DROP TABLE IF EXISTS canal CASCADE;
DROP TABLE IF EXISTS especialidad CASCADE;
DROP TABLE IF EXISTS pais CASCADE;

CREATE TABLE pais (
    pais_id SERIAL PRIMARY KEY,
    pais_nombre VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE especialidad (
    especialidad_id SERIAL PRIMARY KEY,
    especialidad_nombre VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE canal (
    canal_id SERIAL PRIMARY KEY,
    canal_nombre VARCHAR(150) NOT NULL,
    pais_id INT NOT NULL REFERENCES pais(pais_id),
    especialidad_id INT REFERENCES especialidad(especialidad_id)
);

CREATE TABLE cliente (
    cliente_id SERIAL PRIMARY KEY,
    cliente_nombre VARCHAR(200) NOT NULL,
    pais_id INT NOT NULL REFERENCES pais(pais_id),
    canal_id INT REFERENCES canal(canal_id)
);

CREATE TABLE vendedor (
    vendedor_id SERIAL PRIMARY KEY,
    vendedor_nombre VARCHAR(150) NOT NULL
);

CREATE TABLE preventas (
    preventas_id SERIAL PRIMARY KEY,
    preventas_nombre VARCHAR(150) NOT NULL,
    portafolio VARCHAR(150)
);

CREATE TABLE organizacion (
    organizacion_id SERIAL PRIMARY KEY,
    nombre VARCHAR(200) NOT NULL,
    pais_id INT REFERENCES pais(pais_id)
);

CREATE TABLE rol (
    rol_id SERIAL PRIMARY KEY,
    nombre_rol VARCHAR(100) NOT NULL UNIQUE,
    descripcion TEXT
);

CREATE TABLE usuario (
    usuario_id SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    organizacion_id INT REFERENCES organizacion(organizacion_id),
    rol_id INT REFERENCES rol(rol_id),
    activo BOOLEAN DEFAULT TRUE,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE oportunidad (
    oportunidad_id SERIAL PRIMARY KEY,
    cliente_id INT NOT NULL REFERENCES cliente(cliente_id),
    vendedor_id INT NOT NULL REFERENCES vendedor(vendedor_id),
    preventas_id INT NOT NULL REFERENCES preventas(preventas_id),
    canal_id INT REFERENCES canal(canal_id),
    solucion_portafolio VARCHAR(150),
    monto_estimado NUMERIC(12,2),
    etapa VARCHAR(80),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE actividad (
    actividad_id SERIAL PRIMARY KEY,
    tipo_actividad VARCHAR(80) NOT NULL,
    titulo VARCHAR(200) NOT NULL,
    detalle TEXT,
    fecha_inicio TIMESTAMP NOT NULL,
    fecha_fin TIMESTAMP,
    estado VARCHAR(30) NOT NULL,
    resultado VARCHAR(100),
    avance_pct NUMERIC(5,2) DEFAULT 0 CHECK (avance_pct >= 0 AND avance_pct <= 100),
    prioridad VARCHAR(30),
    cliente_id INT REFERENCES cliente(cliente_id),
    preventas_id INT REFERENCES preventas(preventas_id),
    oportunidad_id INT REFERENCES oportunidad(oportunidad_id),
    canal_id INT REFERENCES canal(canal_id),
    especialidad_id INT REFERENCES especialidad(especialidad_id),
    responsable_id INT REFERENCES usuario(usuario_id),
    creado_por INT REFERENCES usuario(usuario_id),
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actualizado_por INT REFERENCES usuario(usuario_id),
    actualizado_en TIMESTAMP,
    CONSTRAINT chk_actividad_estado CHECK (estado IN ('EN_PREPARACION', 'PLANIFICADA', 'EN_CURSO', 'BLOQUEADA', 'COMPLETADA', 'CANCELADA')),
    CONSTRAINT chk_actividad_prioridad CHECK (prioridad IS NULL OR prioridad IN ('BAJA', 'MEDIA', 'ALTA', 'CRITICA')),
    CONSTRAINT chk_actividad_completada_resultado CHECK (estado <> 'COMPLETADA' OR resultado IS NOT NULL)
);

CREATE TABLE actividad_evento (
    evento_id SERIAL PRIMARY KEY,
    actividad_id INT NOT NULL REFERENCES actividad(actividad_id),
    timestamp_evento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    accion VARCHAR(100) NOT NULL,
    descripcion_actividad TEXT,
    estado_actividad VARCHAR(30),
    usuario_id INT REFERENCES usuario(usuario_id)
);

CREATE TABLE actividad_adjunto (
    adjunto_id SERIAL PRIMARY KEY,
    actividad_id INT NOT NULL REFERENCES actividad(actividad_id),
    nombre_archivo VARCHAR(255) NOT NULL,
    mime_type VARCHAR(100),
    tamano_bytes BIGINT,
    checksum_sha256 VARCHAR(100),
    fuente VARCHAR(100),
    external_id VARCHAR(100),
    clasificacion VARCHAR(100),
    extra_metadata JSONB,
    url_o_ruta TEXT,
    subido_por INT REFERENCES usuario(usuario_id),
    subido_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_actividad_estado ON actividad(estado);
CREATE INDEX idx_actividad_responsable ON actividad(responsable_id);
CREATE INDEX idx_actividad_cliente ON actividad(cliente_id);
CREATE INDEX idx_actividad_oportunidad ON actividad(oportunidad_id);
CREATE INDEX idx_actividad_fecha_inicio ON actividad(fecha_inicio);
CREATE INDEX idx_evento_actividad ON actividad_evento(actividad_id);
CREATE INDEX idx_adjunto_actividad ON actividad_adjunto(actividad_id);

