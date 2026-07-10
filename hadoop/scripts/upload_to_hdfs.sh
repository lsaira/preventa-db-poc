#!/usr/bin/env bash
set -euo pipefail

hdfs dfs -mkdir -p /preventa/input /preventa/output
hdfs dfs -put -f /preventa/input/actividades_historicas.csv /preventa/input/
hdfs dfs -put -f /preventa/input/eventos_historicos.csv /preventa/input/
hdfs dfs -put -f /preventa/input/interacciones_historicas.json /preventa/input/
hdfs dfs -ls /preventa/input

