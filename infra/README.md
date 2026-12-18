# Comro: usługi na VPS

Jedno polecenie stawia na świeżym serwerze (Ubuntu 24.04 lub Debian 12):

| Usługa | Adres | Do czego |
|---|---|---|
| n8n | https://n8n.comro.pl | automatyzacje, integracje, webhooki |
| Umami | https://stats.comro.pl | statystyki odwiedzin bez cookies |
| Kaneo | https://kaneo.comro.pl | tablica zadań projektu |
| Postgres | tylko wewnątrz serwera | osobna baza dla każdej usługi |
| Caddy | porty 80 i 443 | certyfikaty SSL i przekierowanie ruchu |

Do tego zapora (otwarte tylko SSH, 80, 443), fail2ban, automatyczne poprawki bezpieczeństwa i nocna kopia baz.

## Kolejność

1. Kup VPS z systemem Ubuntu 24.04 i zapisz jego adres IP.
2. W DNS domeny comro.pl dodaj trzy rekordy A wskazujące na ten adres: `n8n`, `stats`, `kaneo`.
3. Zaloguj się na serwer przez SSH jako root i wklej:

   ```
   curl -fsSL https://raw.githubusercontent.com/czarnymwkp/Comro-www/source/infra/install.sh | bash
   ```

4. Skrypt na końcu wypisze, które rekordy DNS już działają, i trzy adresy do pierwszego logowania.

## Zaraz po instalacji

- **n8n**: załóż konto właściciela. Zostaje nim pierwsza osoba, która otworzy adres.
- **Umami**: domyślne logowanie to `admin` / `umami`. Zmień hasło od razu.
- **Kaneo**: załóż konto, potem w `/opt/comro/.env` ustaw `KANEO_DISABLE_REGISTRATION=true` i wykonaj `cd /opt/comro && docker compose up -d`.
- Zrób kopię pliku `/opt/comro/.env`. Bez `N8N_ENCRYPTION_KEY` nie da się odczytać poświadczeń zapisanych w n8n.

## Codzienna obsługa

```
cd /opt/comro
docker compose ps                 # stan usług
docker compose logs -f n8n        # logi jednej usługi
docker compose pull && docker compose up -d   # aktualizacja
```

Kopie baz leżą w `/opt/comro/backups` (14 dni). Są na tym samym serwerze, więc warto je co jakiś czas ściągać na domowy komputer.

## Czego skrypt nie robi

- Nie wyłącza logowania hasłem przez SSH. Zrób to ręcznie po dodaniu klucza, żeby nie odciąć sobie dostępu.
- Nie stawia jeszcze samej aplikacji Comro ani serwera do mailingu.
- Paczka przeszła sprawdzenie składni i `docker compose config`, ale nie była jeszcze uruchomiona na prawdziwym serwerze.
