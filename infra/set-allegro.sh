#!/usr/bin/env bash
# Comro: włącza w panelu podłączanie kont Allegro.
# Klucze aplikacji z apps.developer.allegro.pl wpisuje właściciel na serwerze. Trafiają wyłącznie do /opt/comro/.env.
# W aplikacji Allegro adres przekierowania to: https://app.comro.pl/api/integracje/allegro/callback
#
#   ssh -t root@ADRES "curl -fsSL https://raw.githubusercontent.com/czarnymwkp/Comro-www/source/infra/set-allegro.sh -o /tmp/set-allegro.sh && bash /tmp/set-allegro.sh"
set -euo pipefail

RAW="${COMRO_RAW:-https://raw.githubusercontent.com/czarnymwkp/Comro-www/source/infra}"
DIR="${COMRO_DIR:-/opt/comro}"
ENV_FILE="$DIR/.env"

[ -f "$ENV_FILE" ] || { echo "Nie ma pliku $ENV_FILE. Czy panel jest zainstalowany?"; exit 1; }
[ -r /dev/tty ] || { echo "Uruchom przez ssh z opcją -t, żeby dało się wpisać klucze."; exit 1; }

ask() { # ask ZMIENNA "pytanie" [ukryte]
  local answer
  printf '%s: ' "$2" > /dev/tty
  if [ "${3:-}" = "ukryte" ]; then IFS= read -rs answer < /dev/tty; echo > /dev/tty; else IFS= read -r answer < /dev/tty; fi
  answer="${answer#"${answer%%[![:space:]]*}"}"; answer="${answer%"${answer##*[![:space:]]}"}"
  [ -n "$answer" ] || { echo "Pusta wartość, nic nie zmieniam."; exit 1; }
  case "$answer" in *"'"*) echo "Wartość zawiera apostrof ('), którego nie da się bezpiecznie zapisać."; exit 1 ;; esac
  printf -v "$1" '%s' "$answer"
}

ask CLIENT_ID "Client ID z apps.developer.allegro.pl"
ask CLIENT_SECRET "Client Secret, znaków nie będzie widać" ukryte

cp -p "$ENV_FILE" "$ENV_FILE.przed-allegro"

# Podmienia jedną zmienną w .env, zachowując prawa pliku.
set_var() {
  local key="$1" value="$2" tmp
  tmp="$(mktemp "$ENV_FILE.XXXXXX")"
  grep -v "^$key=" "$ENV_FILE" > "$tmp" || true
  printf '%s=%s\n' "$key" "$value" >> "$tmp"
  chmod --reference="$ENV_FILE" "$tmp"
  chown --reference="$ENV_FILE" "$tmp"
  mv "$tmp" "$ENV_FILE"
}

# Klucz szyfrujący dane integracji powstaje raz, na serwerze. Nie wolno go potem zmieniać: stare tokeny przestałyby się odczytywać.
grep -q '^APP_INTEGRATIONS_KEY=.\{32,\}' "$ENV_FILE" || set_var APP_INTEGRATIONS_KEY "$(openssl rand -hex 32)"
set_var ALLEGRO_CLIENT_ID "'$CLIENT_ID'"
set_var ALLEGRO_CLIENT_SECRET "'$CLIENT_SECRET'"
grep -q '^ALLEGRO_ENV=' "$ENV_FILE" || set_var ALLEGRO_ENV production
unset CLIENT_SECRET

cd "$DIR"
cp -p compose.app.yml compose.app.yml.przed-allegro
curl -fsSL "$RAW/compose.app.yml" -o compose.app.yml
docker compose config -q
echo "Zapisane. Restartuję panel..."
docker compose up -d app
sleep 8

if docker compose exec -T app node -e 'const e=process.env;process.exit(e.INTEGRATIONS_KEY&&e.INTEGRATIONS_KEY.length>=32&&e.ALLEGRO_CLIENT_ID&&e.ALLEGRO_CLIENT_SECRET?0:1)'; then
  echo "OK: panel widzi klucze Allegro. Na app.comro.pl/integracje kafelek Allegro ma teraz etykietę Dodaj."
  echo "Ważne: skopiuj /opt/comro/.env w bezpieczne miejsce. Bez APP_INTEGRATIONS_KEY nie da się odczytać podłączonych kont."
else
  echo "BŁĄD: panel nie widzi kluczy. Poprzednie pliki: $ENV_FILE.przed-allegro i compose.app.yml.przed-allegro"
  exit 1
fi
