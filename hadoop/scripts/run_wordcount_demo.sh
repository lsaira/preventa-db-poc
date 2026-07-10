#!/usr/bin/env bash
set -euo pipefail

hdfs dfs -rm -r -f /preventa/output/wordcount_interacciones
hdfs dfs -cat /preventa/input/interacciones_historicas.json \
  | tr '[:upper:]' '[:lower:]' \
  | tr -cs '[:alpha:]' '\n' \
  | grep -E '^[a-z]{5,}$' \
  | sort \
  | uniq -c \
  | sort -nr \
  | head -30 \
  | awk '{print $2","$1}' > /tmp/wordcount_interacciones.csv
hdfs dfs -mkdir -p /preventa/output/wordcount_interacciones
hdfs dfs -put -f /tmp/wordcount_interacciones.csv /preventa/output/wordcount_interacciones/part-00000
hdfs dfs -cat /preventa/output/wordcount_interacciones/part-00000

