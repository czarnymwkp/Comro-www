# Comro: strona comro.pl i skrypty serwera

Pełny stan projektu jest w prywatnym repozytorium panelu: `comro-app/docs/STAN-PROJEKTU.md` (na komputerze właściciela `D:\comro\comro-app`). Przeczytaj go na początku sesji.

## To repozytorium

- gałąź `source`: kod strony (Next.js 15, eksport statyczny, Tailwind 3, Three.js) i katalog `infra/` ze skryptami serwera VPS
- gałąź `main`: zbudowana strona. Hosting pobiera ją sam co 15 minut, więc push do `main` to publikacja.

Repozytorium jest publiczne. Nie zapisuj tu haseł, kluczy ani danych, które nie są jawne.

## Publikacja strony

```
npx next build                 # wynik w out/
```

Zawartość `out/` zastępuje pliki w gałęzi `main` (oprócz `README.md`), potem commit i push obu gałęzi. Skrypt na hostingu nie usuwa starych plików z serwera.

## Zasady

- Strona główna zostaje jako „Wkrótce". Pełna strona jest pod `/podglad` i nie podmieniamy jej, dopóki produkt nie ma funkcji.
- Nie używamy nazw konkurencji. Bez ozdobników bez treści: kafelków z ikonami, numerków, kropek, zmyślonych liczb.
- Kolory marki: `#F47521`, `#19232D`, `#F8F5F0`.
- Skrypty w `infra/` pobiera i uruchamia serwer produkcyjny (`curl … | bash`). Po każdej zmianie: `bash -n`, shellcheck i próba na sucho. Instalacje pakietów tylko z `DEBIAN_FRONTEND=noninteractive` i widocznym wyjściem.
