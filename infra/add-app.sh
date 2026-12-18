#!/usr/bin/env bash
# Comro: dodaje panel klienta (app.comro.pl) do działającego serwera. Uruchamiane jako root:
#   curl -fsSL https://raw.githubusercontent.com/czarnymwkp/Comro-www/source/infra/add-app.sh | bash
# Bezpieczne do ponownego uruchomienia. Za pierwszym razem wypisze klucz do dodania w GitHubie i się zatrzyma.
set -euo pipefail

main() {
  RAW="https://raw.githubusercontent.com/czarnymwkp/Comro-www/source/infra"
  REPO="git@github.com:czarnymwkp/comro-app.git"
  DIR=/opt/comro
  [ "$(id -u)" = 0 ] || { echo "Uruchom jako root."; exit 1; }
  [ -f "$DIR/.env" ] || { echo "Najpierw uruchom install.sh (brak $DIR/.env)."; exit 1; }
  cd "$DIR"

  echo "== 1/5 Pliki"
  if ! command -v git >/dev/null || ! command -v ssh-keygen >/dev/null; then
    echo "   instaluję git (do 2 minut, czeka też na ewentualne aktualizacje systemu w tle)"
    # Bez pytań na ekranie: ukryte okno dialogowe zatrzymałoby skrypt bez żadnego komunikatu.
    export DEBIAN_FRONTEND=noninteractive NEEDRESTART_MODE=a NEEDRESTART_SUSPEND=1
    apt-get -o DPkg::Lock::Timeout=180 update -qq
    apt-get -o DPkg::Lock::Timeout=180 -o Dpkg::Options::=--force-confold install -y -qq git openssh-client >/dev/null
  fi
  for f in compose.app.yml Caddyfile deploy-app.sh; do curl -fsSL "$RAW/$f" -o "$f"; done
  chmod +x deploy-app.sh

  echo "== 2/5 Hasła panelu w .env"
  add() { grep -q "^$1=" .env || echo "$1=$2" >> .env; }
  add APP_DB_PASSWORD "$(openssl rand -hex 24)"
  add APP_AUTH_SECRET "$(openssl rand -hex 32)"
  add APP_ALLOW_SIGNUP true
  add SMTP_HOST ""
  add SMTP_PORT 465
  add SMTP_USER ""
  add SMTP_PASS ""
  add SMTP_FROM "\"Comro <kontakt@comro.pl>\""
  chmod 600 .env

  echo "== 3/5 Baza dla panelu"
  APP_DB_PASSWORD="$(grep '^APP_DB_PASSWORD=' .env | cut -d= -f2-)"
  docker compose exec -T postgres psql -v ON_ERROR_STOP=1 -U postgres -q -c "DO \$\$ BEGIN IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'comro') THEN CREATE USER comro; END IF; END \$\$;" -c "ALTER USER comro WITH PASSWORD '${APP_DB_PASSWORD}';"
  if [ "$(docker compose exec -T postgres psql -U postgres -Atc "SELECT 1 FROM pg_database WHERE datname = 'comro'")" != "1" ]; then
    docker compose exec -T postgres createdb -U postgres -O comro comro
  fi

  echo "== 4/5 Dostęp do prywatnego repozytorium"
  mkdir -p .ssh && chmod 700 .ssh
  [ -f .ssh/deploy_comro_app ] || ssh-keygen -q -t ed25519 -N "" -C "comro-vps-deploy" -f .ssh/deploy_comro_app
  # Klucz serwera GitHub wpisany na stałe, żeby połączenie nie mogło trafić do podstawionego serwera.
  echo "github.com ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOMqqnkVzrm0SdG6UOoqKLsabgH5C9okWi0dh2l9GKJl" > .ssh/known_hosts
  export GIT_SSH_COMMAND="ssh -i $DIR/.ssh/deploy_comro_app -o IdentitiesOnly=yes -o UserKnownHostsFile=$DIR/.ssh/known_hosts -o StrictHostKeyChecking=yes"
  if [ ! -d app-src/.git ]; then
    if ! git clone -q "$REPO" app-src 2>/tmp/comro-clone.err; then
      echo
      echo "Serwer nie ma jeszcze dostępu do repozytorium. Zrób to raz:"
      echo "  1. Otwórz https://github.com/czarnymwkp/comro-app/settings/keys/new"
      echo "  2. Title: comro-vps. W pole Key wklej całą linię poniżej. NIE zaznaczaj 'Allow write access'."
      echo
      cat .ssh/deploy_comro_app.pub
      echo
      echo "  3. Kliknij Add key i uruchom to samo polecenie jeszcze raz."
      echo
      echo "(powód: $(tail -n1 /tmp/comro-clone.err))"
      exit 0
    fi
  fi

  echo "== 5/5 Budowanie i start panelu (pierwszy raz trwa kilka minut)"
  grep -q '^COMPOSE_FILE=' .env || echo "COMPOSE_FILE=compose.yml:compose.app.yml" >> .env
  ./deploy-app.sh --force
  docker compose up -d caddy
  docker compose exec -T caddy caddy reload --config /etc/caddy/Caddyfile >/dev/null 2>&1 || docker compose restart caddy
  cat > /etc/cron.d/comro-deploy-app <<CRON
*/5 * * * * root $DIR/deploy-app.sh >> /var/log/comro-deploy-app.log 2>&1
CRON
  chmod 644 /etc/cron.d/comro-deploy-app

  DOMAIN="$(grep '^DOMAIN=' .env | cut -d= -f2-)"
  echo
  echo "Gotowe. Panel: https://app.$DOMAIN"
  echo "  1. Wejdź na https://app.$DOMAIN/rejestracja i załóż swoje konto."
  echo "  2. Zamknij rejestrację:"
  echo "     sed -i 's/^APP_ALLOW_SIGNUP=.*/APP_ALLOW_SIGNUP=false/' $DIR/.env && cd $DIR && docker compose up -d app"
  echo "  3. Reset hasła mailem zadziała po wpisaniu danych skrzynki (SMTP_*) w $DIR/.env."
  echo
  docker compose ps --format 'table {{.Service}}\t{{.Status}}'
}

main "$@" </dev/null
