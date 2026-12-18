#!/usr/bin/env bash
# Comro: ustawia pocztę wychodzącą panelu (reset hasła, zaproszenia do firmy).
# Hasło do skrzynki wpisuje właściciel na serwerze. Nie jest wyświetlane ani zapisywane poza /opt/comro/.env.
#
#   ssh -t root@ADRES "curl -fsSL https://raw.githubusercontent.com/czarnymwkp/Comro-www/source/infra/set-smtp.sh -o /tmp/set-smtp.sh && bash /tmp/set-smtp.sh"
set -euo pipefail

DIR="${COMRO_DIR:-/opt/comro}"
ENV_FILE="$DIR/.env"
HOST="${COMRO_SMTP_HOST:-mail16.lh.pl}"
PORT="${COMRO_SMTP_PORT:-465}"
MAILBOX="${COMRO_SMTP_USER:-kontakt@comro.pl}"

[ -f "$ENV_FILE" ] || { echo "Nie ma pliku $ENV_FILE. Czy panel jest zainstalowany?"; exit 1; }

if [ -n "${COMRO_SMTP_PASS_TEST:-}" ]; then
  PASS="$COMRO_SMTP_PASS_TEST"   # tylko do próby na sucho
else
  [ -r /dev/tty ] || { echo "Uruchom przez ssh z opcją -t, żeby dało się wpisać hasło."; exit 1; }
  printf 'Hasło do skrzynki %s (znaków nie będzie widać): ' "$MAILBOX" > /dev/tty
  IFS= read -rs PASS < /dev/tty
  echo > /dev/tty
fi
[ -n "$PASS" ] || { echo "Puste hasło, nic nie zmieniam."; exit 1; }
case "$PASS" in *"'"*) echo "Hasło zawiera apostrof ('), którego nie da się bezpiecznie zapisać. Zmień hasło skrzynki i spróbuj ponownie."; exit 1 ;; esac

cp -p "$ENV_FILE" "$ENV_FILE.przed-smtp"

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

set_var SMTP_HOST "$HOST"
set_var SMTP_PORT "$PORT"
set_var SMTP_USER "$MAILBOX"
set_var SMTP_PASS "'$PASS'"
unset PASS

echo "Zapisane. Restartuję panel..."
cd "$DIR"
docker compose up -d app
sleep 8

echo "Sprawdzam logowanie do skrzynki..."
CHECK='const n=require("nodemailer");const e=process.env;n.createTransport({host:e.SMTP_HOST,port:+e.SMTP_PORT,secure:e.SMTP_PORT==="465",auth:{user:e.SMTP_USER,pass:e.SMTP_PASS}}).verify().then(()=>console.log("OK: poczta działa."),(x)=>{console.log("BŁĄD: "+x.message);process.exit(1);});'
if docker compose exec -T app node -e "$CHECK"; then
  echo "Gotowe. Sprawdź jeszcze na app.comro.pl/haslo, czy przychodzi mail."
else
  echo "Logowanie do skrzynki się nie udało (najczęściej złe hasło). Uruchom to polecenie jeszcze raz."
  echo "Poprzednia wersja ustawień: $ENV_FILE.przed-smtp"
  exit 1
fi
