#!/usr/bin/env bash
set -euo pipefail

hdfs dfs -rm -r -f /preventa/output/kpi_tipo_actividad
hdfs dfs -cat /preventa/input/actividades_historicas.csv \
  | tail -n +2 \
  | awk -F',' '{print $2}' \
  | sort \
  | uniq -c \
  | awk '{print $2","$1}' > /tmp/kpi_tipo_actividad.csv
hdfs dfs -mkdir -p /preventa/output/kpi_tipo_actividad
hdfs dfs -put -f /tmp/kpi_tipo_actividad.csv /preventa/output/kpi_tipo_actividad/part-00000
hdfs dfs -cat /preventa/output/kpi_tipo_actividad/part-00000

