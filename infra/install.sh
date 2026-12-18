#!/usr/bin/env bash
# Comro: instalacja usług na świeżym VPS (Ubuntu 24.04 lub Debian 12), uruchamiana jako root.
#   curl -fsSL https://raw.githubusercontent.com/czarnymwkp/Comro-www/source/infra/install.sh | bash
# Stawia: Docker, zaporę, fail2ban, Caddy (SSL), Postgres, n8n, Umami, Kaneo i nocną kopię baz.
# Można uruchomić ponownie: istniejących haseł i danych nie nadpisuje.
set -euo pipefail

main() {

  DOMAIN="${DOMAIN:-comro.pl}"
  ACME_EMAIL="${ACME_EMAIL:-kontakt@comro.pl}"
  RAW="https://raw.githubusercontent.com/czarnymwkp/Comro-www/source/infra"
  DIR=/opt/comro

  [ "$(id -u)" = 0 ] || { echo "Uruchom jako root (sudo -i, potem jeszcze raz to polecenie)."; exit 1; }
  . /etc/os-release
  case "${ID:-}" in ubuntu|debian) ;; *) echo "Ten skrypt jest dla Ubuntu lub Debiana, a tu jest: ${PRETTY_NAME:-?}"; exit 1 ;; esac

  echo "== 1/6 Pakiety systemowe"
  export DEBIAN_FRONTEND=noninteractive
  apt-get update -qq
  apt-get install -y -qq ca-certificates curl openssl ufw fail2ban python3-systemd unattended-upgrades cron >/dev/null

  echo "== 2/6 Docker"
  if ! command -v docker >/dev/null 2>&1; then
    curl -fsSL https://get.docker.com | sh >/dev/null
  fi
  systemctl enable --now docker >/dev/null

  echo "== 3/6 Zapora (SSH, 80, 443)"
  SSH_PORT="$( (sshd -T 2>/dev/null | awk '/^port /{p=$2} END{print p}') 2>/dev/null || true)"
  ufw allow "${SSH_PORT:-22}/tcp" >/dev/null
  ufw allow 80/tcp >/dev/null
  ufw allow 443/tcp >/dev/null
  ufw allow 443/udp >/dev/null
  ufw --force enable >/dev/null
  mkdir -p /etc/fail2ban/jail.d
  cat > /etc/fail2ban/jail.d/comro.local <<JAIL
[sshd]
enabled = true
backend = systemd
port = ${SSH_PORT:-22}
JAIL
  systemctl enable fail2ban >/dev/null 2>&1 || true
  systemctl restart fail2ban >/dev/null 2>&1 || echo "   Uwaga: fail2ban nie wystartował (sprawdź: systemctl status fail2ban). Instalacja idzie dalej."

  # Mały serwer bez swapu potrafi ubić kontenery przy braku pamięci.
  if [ "$(swapon --show | wc -l)" = 0 ] && [ "$(awk '/MemTotal/{print int($2/1024)}' /proc/meminfo)" -lt 6000 ]; then
    fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile >/dev/null && swapon /swapfile
    grep -q '^/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
  fi

  echo "== 4/6 Pliki w $DIR"
  mkdir -p "$DIR"
  cd "$DIR"
  for f in compose.yml Caddyfile initdb.sh backup.sh; do
    curl -fsSL "$RAW/$f" -o "$f"
  done
  chmod +x initdb.sh backup.sh

  if [ ! -f .env ]; then
    umask 077
    r() { openssl rand -hex "$1"; }
    cat > .env <<ENV
DOMAIN=$DOMAIN
ACME_EMAIL=$ACME_EMAIL
POSTGRES_PASSWORD=$(r 24)
N8N_DB_PASSWORD=$(r 24)
UMAMI_DB_PASSWORD=$(r 24)
KANEO_DB_PASSWORD=$(r 24)
N8N_ENCRYPTION_KEY=$(r 32)
UMAMI_APP_SECRET=$(r 32)
UMAMI_2FA_KEY=$(r 32)
KANEO_AUTH_SECRET=$(r 32)
KANEO_DISABLE_REGISTRATION=false
ENV
    echo "   Wygenerowano hasła w $DIR/.env (zrób kopię tego pliku, bez klucza n8n nie odczytasz zapisanych poświadczeń)."
  else
    echo "   Plik .env już istnieje, zostawiam bez zmian."
  fi
  chmod 600 .env

  echo "== 5/6 Start usług (pierwsze pobranie obrazów trwa kilka minut)"
  docker compose pull -q
  docker compose up -d

  echo "== 6/6 Nocna kopia baz (03:17)"
  cat > /etc/cron.d/comro-backup <<CRON
17 3 * * * root $DIR/backup.sh >> /var/log/comro-backup.log 2>&1
CRON
  chmod 644 /etc/cron.d/comro-backup

  IP="$( (ip -4 route get 1.1.1.1 2>/dev/null | awk '{for(i=1;i<=NF;i++) if($i=="src") a=$(i+1)} END{print a}') 2>/dev/null || true)"
  echo
  echo "Gotowe. Adres tego serwera: ${IP:-sprawdź w panelu dostawcy}"
  echo
  echo "Rekordy A w DNS (każdy na ${IP:-IP serwera}):"
  for s in n8n stats kaneo; do
    got="$( (getent ahostsv4 "$s.$DOMAIN" 2>/dev/null | awk 'NR==1{a=$1} END{print a}') 2>/dev/null || true)"
    if [ -n "${IP:-}" ] && [ "$got" = "$IP" ]; then st="ustawiony"; else st="BRAK lub inny adres (${got:-nie ma})"; fi
    echo "  $s.$DOMAIN  ->  $st"
  done
  echo
  echo "Gdy DNS wskazuje na serwer, Caddy sam pobierze certyfikaty (do kilku minut). Potem OD RAZU:"
  echo "  1. https://n8n.$DOMAIN    załóż konto właściciela (pierwsza osoba, która wejdzie, zostaje właścicielem)"
  echo "  2. https://stats.$DOMAIN  zaloguj się admin / umami i natychmiast zmień hasło"
  echo "  3. https://kaneo.$DOMAIN  załóż konto, potem w $DIR/.env ustaw KANEO_DISABLE_REGISTRATION=true"
  echo "     i wykonaj: cd $DIR && docker compose up -d"
  echo
  docker compose ps --format 'table {{.Service}}\t{{.Status}}'
}

main "$@" </dev/null
