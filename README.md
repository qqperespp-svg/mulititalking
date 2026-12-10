# 🇪🇸 MultiTalking

Mobilna aplikacja PWA do nauki hiszpańskiego dla osób mówiących po polsku.

## Funkcje

- **Adaptacyjna trudność A1 → A2 → B1 — osobno dla każdego trybu** — awans dopiero po
  przerobieniu całego materiału z aktualnego poziomu (100% haseł i zdań danego trybu)
  oraz przy skuteczności ≥70%; spadek poniżej 55%; mnożnik XP ×1 / ×1,5 / ×2,
  trudniejsze dystraktory, dłuższe zdania, akcenty wymagane na B1
- **Blokada awansu trudności** — przełącznik na ekranie głównym i w Postępach:
  zostajesz na aktualnym poziomie, gdy nie czujesz się na siłach próbować
  trudniejszych zadań
- **Układanie słów ze zmyłkami** — 1–3 pojedyncze obce słowa z puli lekcji
  (więcej na wyższych poziomach); przy błędzie widzisz, których słów nie było w zdaniu
- **Podpowiedzi stopniowe** — 💡 do 3 kroków na pytanie (kolejne eliminacje opcji,
  litery hasła, wstawiane słowa; w wymowie: wolne odtwarzanie i podział na kawałki),
  każdy krok kosztuje XP (−25% / −50% / −75%) oraz 🔁 zmiana pytania (2 razy na sesję)
- **Tłumaczenia po każdym zadaniu** — karta ES/PL w informacji zwrotnej, sekcja
  „Do powtórki" i pełne tłumaczenia z sesji na ekranie wyniku
- **5 trybów ćwiczeń:**
  - 🎯 Wybór odpowiedzi
  - 🧩 Układanie słów
  - ✍️ Tłumaczenie (z podpowiedzią)
  - 🎤 Wymowa (lektor + rozpoznawanie mowy, próg zależny od trudności)
  - 🌀 Lekcja kombinacyjna — skonfigurowalny zestaw trybów (sam wybierasz, które
    tryby mają pojawiać się w sesji kombi, minimum jeden)
- **14 lekcji w ścieżce od podstaw do specjalisty** — tematy odblokowują się
  w miarę postępów (poziom XP albo cokolwiek już ćwiczone w temacie):
  1. 🇪🇸 Podstawy · 2. 👋 Codzienne zwroty · 3. 🔢 Liczby i czas · 4. 🏠 Życie codzienne ·
  5. 🛠️ Narzędzia i części · 6. 🔧 Utrzymanie ruchu · 7. ⚡ Elektryka i automatyka ·
  8. 🛢️ Hydraulika siłowa · 9. 💨 Pneumatyka · 10. 🦺 BHP i bezpieczeństwo ·
  11. 🔥 Spawalnictwo i metal · 12. 🖥️ Obróbka CNC · 13. 📦 Magazyn i logistyka ·
  14. 🌬️ Wieże turbin wiatrowych
- **Bez ograniczeń** — żadnych serc, energii ani limitów czasu: uczysz się dokładnie
  tyle, ile chcesz (nawet godzinę czy dwie z rzędu) — cel dzienny to tylko podpowiedź,
  nie blokada
- **🎯 Cel dzienny XP** — wybierasz 10–100 XP dziennie; pasek postępu na ekranie
  głównym, odliczanie na ekranie wyniku, odznaki za regularność
- **📈 Ranking tygodnia** — Twój tygodniowy XP ląduje w Neonie i widzisz TOP 10
  kont (własne API `/api/leaderboard`); Ty podświetlone w tabeli
- **🐉 Jeden bohater: smok 3D** — realistyczne rendery3D postaci (8 etapów rozwoju,
  grafiki w aplikacji, działa offline): po dobrej sesji **skacze i macha flagą**
  wśród konfetti, po słabej — **ciemnieje, smuci się** i wysyła dymek z motywacją
- **📈 8 etapów rozwoju smoka** — od Jaja po Nieśmiertelny ✨ (100 dni serii); kolejne
  etapy to większy smok, dłuższe rogi, korona 👑 i iskry; animacja po sesji zawsze
  pokazuje Twój aktualny etap wraz z założonymi akcesoriami
- **🎒 Szafa (17 elementów)** — nakrycia głowy 🎩, maski 🎭 i stroje 👕 zdobywane za
  postępy (sesje, serie, XP, cele, perfekcyjne sesje); zakładaj po jednym z każdego
  slotu — strój widać na smoku (także w animacji po sesji)
- **🏆 29 odznak** — za sesje, serie, XP, cele dzienne, perfekcyjne sesje, tryby ćwiczeń,
  garderobę i odblokowane drzewo; nowe odznaki z konfetti na ekranie wyniku
- **🔊 Lektor przy każdym hiszpańskim tekście** — przycisk 🔊 w pytaniach
  i w informacji zwrotnej (wymowa i tak miała lektora w trybie 🎤)
- **Rozwój smoka za regularność** (jak w Duolingo): smok rośnie ze serią dni 🔥 — od jaja po nieśmiertelnego
- **Animacje**: skaczący smok z flagą na wyniku, dymek motywacyjny, konfetti, nakładka awansu poziomu, płynne przejścia
- **Ciemny motyw** 🌙 (przełącznik w pasku górnym)
- **Konta w chmurze (własne API + Neon Postgres)** — rejestracja e-mail + hasło;
  postępy synchronizują się automatycznie między urządzeniami. Przy pierwszym
  logowaniu wybierasz, czy wgrać obecny postęp na konto, czy użyć postępu z konta.
  Tryb offline działa lokalnie, a zmiany synchronizują się przy następnym połączeniu
- **Ręczny wybór poziomu trudności** — kliknij chip trybu (ekran główny / Postępy),
  żeby ustawić A1 / A2 / B1 na stałe (📌) albo wrócić do trybu AUTO
- **Zapis postępu**: XP, poziomy, serie, statystyki (localStorage + chmura po zalogowaniu)
- **Offline**: service worker cache'uje aplikację
- **Instalowalna jako PWA** na telefonie

## Uruchomienie lokalne (opcjonalnie)

```bash
python3 -m http.server 8080
# otwórz http://localhost:8080
```

## Wdrożenie na Vercel (krok po kroku)

1. Wejdź na https://github.com/new
2. Nazwa repozytorium: `mulititalking`, widoczność: **Public**, utwórz puste repo
3. W repo kliknij „uploading an existing file" i wgraj wszystkie pliki tego katalogu:
   `index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, `icon-180.png`, `README.md`
4. Zatwierdź commit
5. W panelu Vercel: projekt **mulititalking** → Settings → Git → Connect Repository → wybierz `mulititalking`
6. Wdróż (Deploy) — aplikacja dostępna będzie pod adresem `mulititalking.vercel.app`

> Wymagania: HTTPS (daje je Vercel) — potrzebne do mikrofonu i Service Workera.

## Struktura

| Plik | Rola |
|---|---|
| `index.html` | Cała aplikacja (HTML + CSS + JS, bez builda) |
| `manifest.json` | Manifest PWA |
| `sw.js` | Service worker (tryb offline) |
| `icon-*.png` | Ikony aplikacji |


## Chmura (Neon) — konta i synchronizacja

Backend to **własne funkcje Vercel** (`/api/*`) + baza **Neon (Postgres)**:

- `POST /api/register`, `POST /api/login` — konta e-mail + hasło (hash: scrypt po
  stronie serwera), token HMAC ważny30 dni;
- `GET|PUT /api/progress` — zapis i odczyt całego postępu (Bearer token);
- `GET /api/health` — status konfiguracji.

Hasła i klucze leżą **wyłącznie w zmiennych środowiskowych Vercel**
(`DATABASE_URL`, `TOKEN_SECRET`) — nigdy w kodzie strony.

### Konfiguracja (raz)

1. Utwórz projekt na [neon.tech](https://neon.tech) (darmowy plan wystarczy).
2. Przekaż agentowi jedno z:
   - **klucz API konta Neon** (Console → Account Settings → API Keys) — agent
     sam utworzy projekt, uruchomi schemat i wpisze zmienne do Vercel, albo
   - **connection string (pooled)** istniejącego projektu — agent wykona schemat
     i wpisze zmienne.
3. Schemat bazy (agent i tak go uruchomi):

```sql
create table if not exists accounts (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  pass_hash text not null,
  created_at timestamptz not null default now()
);
create table if not exists progress (
  account_id uuid primary key references accounts(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
```
