#!/usr/bin/env bash
set -euo pipefail

hdfs dfs -rm -r -f /preventa/output/kpi_interacciones_tipo
hdfs dfs -cat /preventa/input/interacciones_historicas.json \
  | sed -n 's/.*"tipo": "\([^"]*\)".*/\1/p' \
  | sort \
  | uniq -c \
  | awk '{print $2","$1}' > /tmp/kpi_interacciones_tipo.csv
hdfs dfs -mkdir -p /preventa/output/kpi_interacciones_tipo
hdfs dfs -put -f /tmp/kpi_interacciones_tipo.csv /preventa/output/kpi_interacciones_tipo/part-00000
hdfs dfs -cat /preventa/output/kpi_interacciones_tipo/part-00000

