DO $$
BEGIN
    IF (SELECT COUNT(*) FROM actividad) < 100 THEN
        RAISE EXCEPTION 'Se esperaban al menos 100 actividades';
    END IF;

    IF EXISTS (SELECT 1 FROM actividad WHERE avance_pct < 0 OR avance_pct > 100) THEN
        RAISE EXCEPTION 'Existen actividades con avance fuera de rango';
    END IF;

    IF EXISTS (SELECT 1 FROM actividad WHERE estado = 'COMPLETADA' AND resultado IS NULL) THEN
        RAISE EXCEPTION 'Existen actividades completadas sin resultado';
    END IF;

    IF EXISTS (SELECT 1 FROM actividad_evento e LEFT JOIN actividad a ON e.actividad_id = a.actividad_id WHERE a.actividad_id IS NULL) THEN
        RAISE EXCEPTION 'Existen eventos sin actividad valida';
    END IF;

    IF EXISTS (SELECT 1 FROM actividad_adjunto ad LEFT JOIN actividad a ON ad.actividad_id = a.actividad_id WHERE a.actividad_id IS NULL) THEN
        RAISE EXCEPTION 'Existen adjuntos sin actividad valida';
    END IF;
END $$;

SELECT 'Validaciones PostgreSQL completadas' AS resultado;

