#!/usr/bin/env bash
set -euo pipefail

hdfs dfs -rm -r -f /preventa/output/kpi_estado
hdfs dfs -cat /preventa/input/actividades_historicas.csv \
  | tail -n +2 \
  | awk -F',' '{print $6}' \
  | sort \
  | uniq -c \
  | awk '{print $2","$1}' > /tmp/kpi_estado.csv
hdfs dfs -mkdir -p /preventa/output/kpi_estado
hdfs dfs -put -f /tmp/kpi_estado.csv /preventa/output/kpi_estado/part-00000
hdfs dfs -cat /preventa/output/kpi_estado/part-00000
