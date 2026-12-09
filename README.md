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
