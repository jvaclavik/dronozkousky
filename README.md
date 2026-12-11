# Dronozkoušky

Interaktivní příprava na online test pilota dronu **A1/A3** u ÚCL (otevřená kategorie, drony do 250 g).

## Spuštění

```bash
yarn
yarn dev
```

Aplikace poběží na <http://localhost:5173>. Server naslouchá i v místní síti, takže ji otevřeš i na mobilu – použij adresu „Network", kterou vypíše `yarn dev` (telefon musí být na stejné Wi‑Fi).

Další příkazy:

- `yarn build` – typová kontrola a produkční build do `dist/` (statické soubory, dají se nahrát kamkoli)
- `yarn preview` – náhled produkčního buildu
- `yarn typecheck`, `yarn format`

## Co aplikace umí

- **Učení** – 9 témat podle osnovy EASA (přesně oblasti testu), 42 krátkých lekcí s tabulkami a shrnutím „Zapamatuj si". Každou lekci si označíš jako zvládnutou.
- **Trénink** – 171 otázek se 4 možnostmi jako v ostrém testu, okamžité vyhodnocení a vysvětlení. Režimy: chytrý (přednost mají neviděné a chybné otázky), chybné, nové, označené vlaječkou, náhodně. Filtr podle témat.
- **Test nanečisto** – 40 otázek, 60 minut, hranice 75 %. Výsledek podle témat a kontrola odpovědí. Rozpracovaný test přežije zavření stránky.
- **Kartičky** – 66 kartiček s čísly a pojmy s opakováním v intervalech (Leitnerův systém).
- **Pokrok** – připravenost, úspěšnost podle témat, historie testů, aktivita.
- **Tahák** – všechna čísla a zkratky na jedné stránce, dá se vytisknout.

Pokrok se ukládá jen v prohlížeči (`localStorage`). Funguje na mobilu i na počítači (klávesy 1–4, Enter, šipky) a podporuje tmavý režim.

## Obsah

Obsah vychází z nařízení (EU) 2019/947 a 2019/945, zákona č. 49/1997 Sb. a opatření ÚCL k zeměpisným zónám **LKR310–LKR320**. Stav k prosinci 2026: mapa **DroneMap** (od 9/2025 místo Dronview), pojištění pro A1 není povinné (od 2023), test je zdarma na dron.caa.gov.cz.

Data jsou v `src/data/`:

- `topics.ts` – lekce
- `questions.ts` – otázky (první odpověď je vždy správná, při zobrazení se míchají)
- `cards.ts` – kartičky

Pravidla se mění – před letem vždy zkontroluj DroneMap a web ÚCL.
