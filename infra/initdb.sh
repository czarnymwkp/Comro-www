#!/bin/bash
# Uruchamia się tylko raz, przy pierwszym starcie pustej bazy: osobna baza i użytkownik dla każdej usługi.
set -e
for app in n8n umami kaneo; do
  var="$(echo "${app}_DB_PASSWORD" | tr '[:lower:]' '[:upper:]')"
  psql -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" <<SQL
CREATE USER ${app} WITH PASSWORD '${!var}';
CREATE DATABASE ${app} OWNER ${app};
SQL
done
