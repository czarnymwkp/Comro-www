#!/usr/bin/env bash
# Comro: nadaje kontu w panelu rolę operatora (strona „Klienci”: zakładanie firm klientów i przełączanie między nimi).
# Podaj adres e-mail konta, które już istnieje w panelu. Kilka adresów oddziel przecinkami.
#
#   ssh -t root@ADRES "curl -fsSL https://raw.githubusercontent.com/czarnymwkp/Comro-www/source/infra/set-operator.sh -o /tmp/set-operator.sh && bash /tmp/set-operator.sh"
set -euo pipefail

RAW="${COMRO_RAW:-https://raw.githubusercontent.com/czarnymwkp/Comro-www/source/infra}"
DIR="${COMRO_DIR:-/opt/comro}"
ENV_FILE="$DIR/.env"

[ -f "$ENV_FILE" ] || { echo "Nie ma pliku $ENV_FILE. Czy panel jest zainstalowany?"; exit 1; }
[ -r /dev/tty ] || { echo "Uruchom przez ssh z opcją -t, żeby dało się wpisać adres."; exit 1; }

printf 'Adres e-mail operatora (konto musi już istnieć w panelu): ' > /dev/tty
IFS= read -r EMAILS < /dev/tty
EMAILS="${EMAILS//[[:space:]]/}"
case "$EMAILS" in
  ''|*[!A-Za-z0-9@._+,-]*) echo "To nie wygląda na adres e-mail, nic nie zmieniam."; exit 1 ;;
  *@*) ;;
  *) echo "To nie wygląda na adres e-mail, nic nie zmieniam."; exit 1 ;;
esac

cp -p "$ENV_FILE" "$ENV_FILE.przed-operatorem"
tmp="$(mktemp "$ENV_FILE.XXXXXX")"
grep -v '^APP_OPERATOR_EMAILS=' "$ENV_FILE" > "$tmp" || true
printf 'APP_OPERATOR_EMAILS=%s\n' "$EMAILS" >> "$tmp"
chmod --reference="$ENV_FILE" "$tmp"
chown --reference="$ENV_FILE" "$tmp"
mv "$tmp" "$ENV_FILE"

cd "$DIR"
cp -p compose.app.yml compose.app.yml.przed-operatorem
curl -fsSL "$RAW/compose.app.yml" -o compose.app.yml
docker compose config -q
echo "Zapisane. Restartuję panel..."
docker compose up -d app
sleep 8

if docker compose exec -T app node -e 'process.exit(process.env.OPERATOR_EMAILS?0:1)'; then
  echo "OK: po zalogowaniu na $EMAILS w menu konta (prawy górny róg) jest pozycja Klienci."
else
  echo "BŁĄD: panel nie widzi ustawienia. Poprzednie pliki: $ENV_FILE.przed-operatorem i compose.app.yml.przed-operatorem"
  exit 1
fi
