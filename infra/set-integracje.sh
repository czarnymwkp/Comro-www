#!/usr/bin/env bash
# Comro: włącza w panelu zapisywanie danych integracji (formularze „Dodaj integrację”).
# Tworzy na serwerze klucz szyfrujący APP_INTEGRATIONS_KEY, jeśli go jeszcze nie ma. O nic nie pyta.
#
#   ssh root@ADRES "curl -fsSL https://raw.githubusercontent.com/czarnymwkp/Comro-www/source/infra/set-integracje.sh -o /tmp/set-integracje.sh && bash /tmp/set-integracje.sh"
set -euo pipefail

RAW="${COMRO_RAW:-https://raw.githubusercontent.com/czarnymwkp/Comro-www/source/infra}"
DIR="${COMRO_DIR:-/opt/comro}"
ENV_FILE="$DIR/.env"

[ -f "$ENV_FILE" ] || { echo "Nie ma pliku $ENV_FILE. Czy panel jest zainstalowany?"; exit 1; }

cp -p "$ENV_FILE" "$ENV_FILE.przed-integracjami"

# Klucz powstaje raz. Nie wolno go potem zmieniać: zapisane dane integracji przestałyby się odczytywać.
if grep -q '^APP_INTEGRATIONS_KEY=.\{32,\}' "$ENV_FILE"; then
  echo "Klucz szyfrujący już jest, zostawiam go bez zmian."
else
  tmp="$(mktemp "$ENV_FILE.XXXXXX")"
  grep -v '^APP_INTEGRATIONS_KEY=' "$ENV_FILE" > "$tmp" || true
  printf 'APP_INTEGRATIONS_KEY=%s\n' "$(openssl rand -hex 32)" >> "$tmp"
  chmod --reference="$ENV_FILE" "$tmp"
  chown --reference="$ENV_FILE" "$tmp"
  mv "$tmp" "$ENV_FILE"
  echo "Utworzyłem klucz szyfrujący."
fi

cd "$DIR"
cp -p compose.app.yml compose.app.yml.przed-integracjami
curl -fsSL "$RAW/compose.app.yml" -o compose.app.yml
docker compose config -q
echo "Restartuję panel..."
docker compose up -d app
sleep 8

if docker compose exec -T app node -e 'const k=process.env.INTEGRATIONS_KEY;process.exit(k&&k.length>=32?0:1)'; then
  echo "OK: panel może zapisywać dane integracji."
  echo "Ważne: skopiuj /opt/comro/.env w bezpieczne miejsce. Bez APP_INTEGRATIONS_KEY nie da się odczytać zapisanych kont."
else
  echo "BŁĄD: panel nie widzi klucza. Poprzednie pliki: $ENV_FILE.przed-integracjami i compose.app.yml.przed-integracjami"
  exit 1
fi
