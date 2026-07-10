CREATE OR REPLACE VIEW vw_kpi_actividades_por_estado AS
SELECT estado, COUNT(*) AS total
FROM actividad
GROUP BY estado;

CREATE OR REPLACE VIEW vw_kpi_avance_por_preventa AS
SELECT
    p.preventas_nombre,
    ROUND(AVG(a.avance_pct), 2) AS avance_promedio,
    COUNT(*) AS total_actividades
FROM actividad a
JOIN preventas p ON a.preventas_id = p.preventas_id
GROUP BY p.preventas_nombre;

CREATE OR REPLACE VIEW vw_kpi_bloqueadas_por_canal AS
SELECT
    c.canal_nombre,
    COUNT(*) AS total_bloqueadas
FROM actividad a
JOIN canal c ON a.canal_id = c.canal_id
WHERE a.estado = 'BLOQUEADA'
GROUP BY c.canal_nombre;

CREATE OR REPLACE VIEW vw_kpi_actividad_por_pais AS
SELECT
    p.pais_nombre,
    COUNT(a.actividad_id) AS total_actividades
FROM actividad a
JOIN cliente cl ON a.cliente_id = cl.cliente_id
JOIN pais p ON cl.pais_id = p.pais_id
GROUP BY p.pais_nombre;

