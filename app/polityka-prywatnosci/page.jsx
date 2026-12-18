// Dokument przygotowany z szablonu jako punkt wyjścia. Przed startem płatnej usługi
// warto dać go do przejrzenia radcy prawnemu lub adwokatowi.

export const metadata = {
  title: 'Polityka prywatności | Comro',
  description: 'Jakie dane zbiera strona comro.pl, po co i jak długo je przechowujemy.',
  alternates: { canonical: '/polityka-prywatnosci/' },
};

const MAIL = 'kontakt@comro.pl';

function H2({ children }) {
  return <h2 className="mt-14 text-2xl font-bold tracking-tight text-ink sm:text-[1.75rem]">{children}</h2>;
}
function H3({ children }) {
  return <h3 className="mt-8 text-lg font-bold text-ink">{children}</h3>;
}
function P({ children }) {
  return <p className="mt-4 leading-relaxed text-slate-700">{children}</p>;
}
function Ul({ children }) {
  return <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-slate-700 marker:text-slate-400">{children}</ul>;
}
function Mail() {
  return <a href={`mailto:${MAIL}`} className="font-semibold text-ink underline decoration-brand-500 underline-offset-4">{MAIL}</a>;
}

const prawa = [
  ['Dostęp do danych (art. 15 RODO)', 'Możesz zapytać, czy mamy Twój adres, i dostać kopię tego, co przechowujemy.'],
  ['Sprostowanie (art. 16)', 'Możesz poprosić o poprawienie błędnego adresu.'],
  ['Usunięcie (art. 17)', 'Możesz zażądać usunięcia adresu z listy. Robimy to bez zadawania pytań.'],
  ['Ograniczenie przetwarzania (art. 18)', 'Możesz zażądać, żebyśmy wstrzymali korzystanie z danych na czas wyjaśnienia sprawy.'],
  ['Przenoszenie danych (art. 20)', 'Możesz dostać swoje dane w pliku, który odczyta inny system.'],
  ['Sprzeciw (art. 21)', 'Możesz sprzeciwić się przetwarzaniu, które opieramy na naszym uzasadnionym interesie.'],
  ['Cofnięcie zgody', 'Zgodę na wiadomość o starcie cofasz w każdej chwili. Nie wpływa to na legalność tego, co działo się przed cofnięciem.'],
];

export default function Polityka() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <header className="border-b border-ink/10">
        <div className="container-x flex h-20 items-center justify-between">
          <a href="/" aria-label="Comro, strona główna"><img src="/logo.svg" alt="Comro" className="h-9 w-auto" /></a>
          <a href="/" className="text-sm font-semibold text-ink underline decoration-brand-500 underline-offset-4">Strona główna</a>
        </div>
      </header>

      <article className="container-x pb-24 pt-14 sm:pt-20"><div className="max-w-[44rem]">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Polityka prywatności</h1>
        <p className="mt-4 text-slate-600">Obowiązuje od 18 grudnia 2026 r.</p>
        <p className="mt-8 text-lg leading-relaxed text-slate-700">
          Strona comro.pl zbiera bardzo mało danych. Nie używa plików cookies ani narzędzi śledzących zewnętrznych firm.
          Jedyne dane osobowe, o które prosimy, to adres e-mail, jeśli chcesz dostać wiadomość o starcie Comro.
        </p>

        <H2>1. Kto jest administratorem danych</H2>
        <P>
          Administratorem danych jest Łukasz Czarnota, prowadzący jednoosobową działalność gospodarczą pod firmą{' '}
          <strong className="text-ink">Ant.IT Łukasz Czarnota</strong>, Słodków Drugi 5, 23-206 Stróża, NIP 7151914701.
        </P>
        <P>We wszystkich sprawach dotyczących danych osobowych napisz na adres <Mail />.</P>

        <H2>2. Jakie dane zbieramy i po co</H2>

        <H3>Lista oczekujących</H3>
        <P>
          Gdy zostawiasz adres w formularzu, zapisujemy adres e-mail, datę i godzinę zapisu oraz informację o wyrażonej zgodzie.
          W formularzu zapisów do bety możesz dodatkowo podać adres sklepu lub konta sprzedażowego.
        </P>
        <Ul>
          <li><strong className="text-ink">Cel:</strong> wysłanie wiadomości o starcie Comro i o naborze do bety.</li>
          <li>
            <strong className="text-ink">Podstawa prawna:</strong> Twoja zgoda, czyli art. 6 ust. 1 lit. a RODO.
            Ta sama zgoda obejmuje przesłanie informacji handlowej pocztą elektroniczną (art. 398 Prawa komunikacji elektronicznej).
          </li>
          <li>
            <strong className="text-ink">Jak długo:</strong> do wysłania wiadomości o starcie albo do cofnięcia zgody,
            nie dłużej niż 24 miesiące od zapisu. Potem adres usuwamy.
          </li>
        </Ul>
        <P>Podanie adresu jest dobrowolne. Bez niego nie wyślemy powiadomienia, ale ze strony korzystasz tak samo.</P>

        <H3>Korespondencja e-mail</H3>
        <P>
          Gdy do nas piszesz, przetwarzamy Twój adres e-mail i treść wiadomości, żeby odpowiedzieć.
          Podstawą jest nasz uzasadniony interes (art. 6 ust. 1 lit. f RODO), czyli prowadzenie korespondencji.
          Wiadomości przechowujemy do 3 lat od ostatniego kontaktu, chyba że wcześniej zgłosisz sprzeciw.
        </P>

        <H3>Statystyka odwiedzin</H3>
        <P>
          Odwiedziny liczymy programem Umami, który działa na naszym własnym serwerze. Zapisuje on czas wizyty,
          adres podstrony, stronę, z której przyszedł ruch, rodzaj urządzenia, przeglądarkę, system, język
          oraz przybliżoną lokalizację (kraj, region, miasto) ustaloną na podstawie adresu IP.
          Samego adresu IP nie zapisuje i nie używa plików cookies. Odsłony z jednej wizyty łączy okresowo zmienianym,
          zaszyfrowanym skrótem, z którego nie da się odtworzyć adresu IP ani rozpoznać konkretnej osoby.
          Podstawą jest nasz uzasadniony interes (art. 6 ust. 1 lit. f RODO), czyli sprawdzanie, jak działa strona.
          Jeśli Twoja przeglądarka wysyła sygnał „Do Not Track", wizyta nie jest liczona.
        </P>

        <H3>Logi serwera</H3>
        <P>
          Serwer, na którym działa strona, zapisuje w logach technicznych adres IP, czas żądania, adres podstrony
          i informację o przeglądarce. Jest to potrzebne do utrzymania strony i ochrony przed nadużyciami
          (art. 6 ust. 1 lit. f RODO). Logi są przechowywane przez czas ustalony przez dostawcę hostingu i potrzebny do tych celów.
        </P>

        <H2>3. Komu przekazujemy dane</H2>
        <Ul>
          <li>
            <strong className="text-ink">LH.pl Sp. z o.o.</strong> z siedzibą w Poznaniu. To dostawca hostingu i poczty,
            na którego serwerach w Polsce działa strona i skrzynka <span className="whitespace-nowrap">{MAIL}</span>.
          </li>
          <li>
            <strong className="text-ink">KORBANK S.A.</strong> z siedzibą we Wrocławiu (marka k.pl). To dostawca serwera,
            na którym działa nasze narzędzie do statystyk odwiedzin.
          </li>
          <li><strong className="text-ink">Organy publiczne</strong>, wyłącznie wtedy, gdy zobowiązują nas do tego przepisy.</li>
        </Ul>
        <P>Nie sprzedajemy danych i nie udostępniamy ich w celach reklamowych.</P>

        <H2>4. Przekazywanie danych poza EOG</H2>
        <P>Dane z listy oczekujących i statystyk przechowujemy wyłącznie na serwerach w Polsce. Nie przekazujemy ich poza Europejski Obszar Gospodarczy.</P>

        <H2>5. Twoje prawa</H2>
        <dl className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
          {prawa.map(([t, d]) => (
            <div key={t} className="py-4 sm:grid sm:grid-cols-[15rem_1fr] sm:gap-6">
              <dt className="font-semibold text-ink">{t}</dt>
              <dd className="mt-1 leading-relaxed text-slate-700 sm:mt-0">{d}</dd>
            </div>
          ))}
        </dl>
        <P>
          Żeby skorzystać z tych praw, napisz na <Mail />. Odpowiadamy w ciągu 30 dni.
          W skomplikowanych sprawach termin może się wydłużyć o kolejne dwa miesiące, o czym uprzedzimy.
        </P>
        <P>
          Jeśli uznasz, że przetwarzamy dane niezgodnie z prawem, możesz złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych,
          ul. Stawki 2, 00-193 Warszawa, uodo.gov.pl.
        </P>

        <H2>6. Jak chronimy dane</H2>
        <Ul>
          <li>Połączenie ze stroną jest szyfrowane (TLS).</li>
          <li>Plik z listą adresów leży w katalogu zamkniętym dla przeglądarek i nie da się go pobrać przez sieć.</li>
          <li>Dostęp do listy ma wyłącznie administrator.</li>
        </Ul>

        <H2>7. Profilowanie</H2>
        <P>Nie podejmujemy wobec Ciebie zautomatyzowanych decyzji i nie profilujemy w rozumieniu art. 22 RODO.</P>

        <H2>8. Pliki cookies</H2>
        <P>
          Strona nie zapisuje plików cookies. Nie korzystamy ze skryptów analitycznych ani reklamowych zewnętrznych firm,
          a statystyki i czcionki ładujemy z własnych serwerów. Dlatego nie wyświetlamy okna zgody na cookies.
        </P>

        <H2>9. Zmiany polityki</H2>
        <P>
          Gdy Comro zacznie działać jako usługa, zakres przetwarzanych danych się zmieni i ten dokument zostanie zaktualizowany.
          Nową wersję opublikujemy na tej stronie z datą, od której obowiązuje. O istotnych zmianach powiadomimy e-mailem osoby zapisane na listę.
        </P>

        <H2>10. Postanowienia końcowe</H2>
        <P>
          W sprawach nieopisanych w tym dokumencie stosuje się RODO (rozporządzenie UE 2016/679),
          ustawę z 10 maja 2018 r. o ochronie danych osobowych oraz pozostałe przepisy prawa polskiego i unijnego.
        </P>
      </div></article>

      <footer className="border-t border-ink/10 py-8 text-center text-sm text-slate-500">© {new Date().getFullYear()} Comro</footer>
    </main>
  );
}
