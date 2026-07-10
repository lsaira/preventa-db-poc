# Modelo entidad relacion

## Entidades principales

- `pais`: catalogo de paises.
- `especialidad`: areas tecnicas de preventa.
- `canal`: canales comerciales por pais y especialidad.
- `cliente`: empresas cliente asociadas a pais y canal.
- `vendedor`: responsables comerciales.
- `preventas`: especialistas tecnicos y portafolio.
- `organizacion`: organizaciones internas.
- `rol`: perfiles de usuario.
- `usuario`: usuarios responsables de actividades.
- `oportunidad`: oportunidades comerciales relacionadas con cliente, vendedor y preventa.
- `actividad`: unidad principal de seguimiento del trabajo de preventa.
- `actividad_evento`: bitacora de cambios y avances.
- `actividad_adjunto`: evidencias o archivos asociados.

## Relaciones clave

- Un pais tiene muchos canales, clientes y organizaciones.
- Un canal pertenece a un pais y puede tener una especialidad.
- Un cliente pertenece a un pais y puede estar asociado a un canal.
- Una oportunidad pertenece a cliente, vendedor y preventa.
- Una actividad puede relacionarse con cliente, preventa, oportunidad, canal y especialidad.
- Una actividad tiene muchos eventos.
- Una actividad tiene muchos adjuntos.
- Un usuario puede crear, actualizar o ser responsable de actividades.

## Reglas de negocio

- `actividad.estado` solo permite estados definidos.
- `actividad.prioridad` solo permite prioridades definidas.
- `actividad.avance_pct` debe estar entre 0 y 100.
- Una actividad completada debe tener resultado.
- Eventos y adjuntos no pueden existir sin una actividad valida.

