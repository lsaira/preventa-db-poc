#!/usr/bin/env bash
set -euo pipefail

hdfs dfs -rm -r -f /preventa/output/kpi_bloqueadas_canal
hdfs dfs -cat /preventa/input/actividades_historicas.csv \
  | tail -n +2 \
  | awk -F',' '$6 == "BLOQUEADA" {print $9}' \
  | sort \
  | uniq -c \
  | awk '{print $2","$1}' > /tmp/kpi_bloqueadas_canal.csv
hdfs dfs -mkdir -p /preventa/output/kpi_bloqueadas_canal
hdfs dfs -put -f /tmp/kpi_bloqueadas_canal.csv /preventa/output/kpi_bloqueadas_canal/part-00000
hdfs dfs -cat /preventa/output/kpi_bloqueadas_canal/part-00000

