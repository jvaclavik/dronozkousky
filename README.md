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
- `yarn preview` – náhled produkčního buildu (včetně offline režimu)
- `yarn icons` – znovu vygeneruje PNG ikony v `public/icons/` (po změně loga)
- `yarn typecheck`, `yarn format`

## Offline a instalace (PWA)

Aplikace je PWA. Při první návštěvě si service worker stáhne celou aplikaci (všechny lekce, otázky i kartičky jsou součástí buildu, zhruba 200 kB) a od té doby funguje úplně bez internetu. Dá se nainstalovat na plochu telefonu i do počítače – na Androidu a v Chrome/Edge nabídne přehled tlačítko **Nainstalovat**, na iPhonu je návod (Sdílet → Přidat na plochu).

- Service worker se registruje jen v produkčním buildu, ne v `yarn dev`. Offline režim si vyzkoušíš přes `yarn build && yarn preview`.
- Prohlížeče povolují service worker jen přes **HTTPS** (nebo na `localhost`). Na mobilu přes adresu „Network“ z `yarn dev` tedy offline režim ani instalace nefungují – aplikaci je potřeba nasadit na HTTPS hosting (Vercel, Netlify, GitHub Pages…). Stačí nahrát obsah `dist/`, cesty jsou relativní, takže funguje i v podadresáři.
- Po nasazení nové verze si ji aplikace stáhne na pozadí a nabídne **Aktualizovat**. Pokrok i rozdělaný test zůstanou.
- Na iPhonu má aplikace přidaná na plochu vlastní úložiště, oddělené od Safari – pokrok ze Safari se do ní nepřenese. Na Androidu se pokrok sdílí s Chrome.

Jak to funguje: `scripts/sw-plugin.ts` po buildu projde `dist/`, vezme šablonu `scripts/sw.js`, doplní do ní seznam všech souborů a verzi (hash jejich obsahu) a zapíše `dist/sw.js`. Registraci, nabídku aktualizace a instalace řeší `src/lib/pwa.ts` a `src/components/Pwa.tsx`.

## Co aplikace umí

- **Učení** – 9 témat podle osnovy EASA (přesně oblasti testu), 42 krátkých lekcí s tabulkami a shrnutím „Zapamatuj si". Každou lekci si označíš jako zvládnutou.
- **Trénink** – 171 otázek se 4 možnostmi jako v ostrém testu, okamžité vyhodnocení a vysvětlení. Režimy: chytrý (přednost mají neviděné a chybné otázky), chybné, nové, označené vlaječkou, náhodně. Filtr podle témat.
- **Test nanečisto** – 40 otázek, 60 minut, hranice 75 %. Výsledek podle témat a kontrola odpovědí. Rozpracovaný test přežije zavření stránky.
- **Kartičky** – 66 kartiček s čísly a pojmy s opakováním v intervalech (Leitnerův systém).
- **Pokrok** – připravenost, úspěšnost podle témat, historie testů, aktivita.
- **Tahák** – všechna čísla a zkratky na jedné stránce, dá se vytisknout.

Pokrok se ukládá jen v prohlížeči (`localStorage`). Funguje offline, na mobilu i na počítači (klávesy 1–4, Enter, šipky) a podporuje tmavý režim.

## Obsah

Obsah vychází z nařízení (EU) 2019/947 a 2019/945, zákona č. 49/1997 Sb. a opatření ÚCL k zeměpisným zónám **LKR310–LKR320**. Stav k prosinci 2026: mapa **DroneMap** (od 9/2025 místo Dronview), pojištění pro A1 není povinné (od 2023), test je zdarma na dron.caa.gov.cz.

Data jsou v `src/data/`:

- `topics.ts` – lekce
- `questions.ts` – otázky (první odpověď je vždy správná, při zobrazení se míchají)
- `cards.ts` – kartičky

Pravidla se mění – před letem vždy zkontroluj DroneMap a web ÚCL.
