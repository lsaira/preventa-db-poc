-- Actividades pendientes por responsable
SELECT
    a.actividad_id,
    a.titulo,
    a.estado,
    a.prioridad,
    a.avance_pct,
    u.nombre AS responsable,
    c.cliente_nombre
FROM actividad a
JOIN usuario u ON a.responsable_id = u.usuario_id
LEFT JOIN cliente c ON a.cliente_id = c.cliente_id
WHERE a.estado IN ('PLANIFICADA', 'EN_CURSO', 'BLOQUEADA')
ORDER BY a.prioridad DESC, a.fecha_inicio;

-- Avance promedio por preventa
SELECT
    p.preventas_nombre,
    ROUND(AVG(a.avance_pct), 2) AS avance_promedio,
    COUNT(*) AS total_actividades
FROM actividad a
JOIN preventas p ON a.preventas_id = p.preventas_id
GROUP BY p.preventas_nombre
ORDER BY avance_promedio DESC;

-- Actividades bloqueadas por canal
SELECT
    ca.canal_nombre,
    COUNT(*) AS total_bloqueadas
FROM actividad a
JOIN canal ca ON a.canal_id = ca.canal_id
WHERE a.estado = 'BLOQUEADA'
GROUP BY ca.canal_nombre
ORDER BY total_bloqueadas DESC;

-- Oportunidades por etapa y monto estimado
SELECT
    etapa,
    COUNT(*) AS total_oportunidades,
    SUM(monto_estimado) AS monto_total
FROM oportunidad
GROUP BY etapa
ORDER BY monto_total DESC;

-- Eventos por actividad
SELECT
    a.actividad_id,
    a.titulo,
    COUNT(e.evento_id) AS total_eventos
FROM actividad a
LEFT JOIN actividad_evento e ON a.actividad_id = e.actividad_id
GROUP BY a.actividad_id, a.titulo
ORDER BY total_eventos DESC, a.actividad_id
LIMIT 20;

