# 🇪🇸 MultiTalking

Mobilna aplikacja PWA do nauki hiszpańskiego dla osób mówiących po polsku.

## Funkcje

- **Adaptacyjny poziom trudności A1 → A2 → B1** — rośnie automatycznie w miarę
  skutecznych odpowiedzi (awans przy ≥85% z ostatnich 20 pytań, spadek poniżej 55%),
  mnożnik XP ×1 / ×1,5 / ×2, trudniejsze dystraktory, dłuższe zdania, akcenty
  wymagane na B1
- **Podpowiedzi i podmiana pytania** — 💡 podpowiedź (eliminuje opcje / wstawia słowo /
  dzieli zdanie, koszt: połowa XP) oraz 🔁 zmiana pytania (2 razy na sesję)
- **Tłumaczenia po każdym zadaniu** — karta ES/PL w informacji zwrotnej, sekcja
  „Do powtórki" i pełne tłumaczenia z sesji na ekranie wyniku
- **5 trybów ćwiczeń:**
  - 🎯 Wybór odpowiedzi
  - 🧩 Układanie słów
  - ✍️ Tłumaczenie (z podpowiedzią)
  - 🎤 Wymowa (lektor + rozpoznawanie mowy, próg zależny od trudności)
  - 🌀 Lekcja kombinacyjna — wszystkie tryby w jednej sesji
- **5 lekcji tematycznych:**
  - 🇪🇸 Podstawy (na co dzień)
  - 🔧 Utrzymanie ruchu
  - 🛢️ Hydraulika siłowa
  - 💨 Pneumatyka
  - 🌬️ Wieże turbin wiatrowych
- **Rozwój postaci za regularność** (jak w Duolingo): maskotka rośnie ze serią dni 🔥 — od jaja po złotą papugę
- **Animacje**: konfetti, nakładka awansu poziomu, płynne przejścia
- **Ciemny motyw** 🌙 (przełącznik w pasku górnym)
- **Zapis postępu**: XP, poziomy, serie, statystyki (localStorage)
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
