#!/usr/bin/env bash
set -euo pipefail

hdfs dfs -rm -r -f /preventa/output/kpi_avance_preventa
hdfs dfs -cat /preventa/input/actividades_historicas.csv \
  | tail -n +2 \
  | awk -F',' '{sum[$8]+=$7; count[$8]+=1} END {for (preventa in sum) printf "%s,%.2f,%d\n", preventa, sum[preventa]/count[preventa], count[preventa]}' \
  | sort > /tmp/kpi_avance_preventa.csv
hdfs dfs -mkdir -p /preventa/output/kpi_avance_preventa
hdfs dfs -put -f /tmp/kpi_avance_preventa.csv /preventa/output/kpi_avance_preventa/part-00000
hdfs dfs -cat /preventa/output/kpi_avance_preventa/part-00000

