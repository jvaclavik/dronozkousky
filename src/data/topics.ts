import type { Topic } from './types';

export const TOPICS: Topic[] = [
  {
    id: 'predpisy',
    title: 'Pravidla a kategorie',
    syllabus: 'Letecké předpisy',
    short:
      'Kdo pravidla určuje, kategorie A1/A2/A3, registrace, věk a povinnosti.',
    icon: 'scale',
    color: '#3b6fd8',
    sections: [
      {
        id: 'predpisy-zaklad',
        title: 'Kdo určuje pravidla',
        blocks: [
          {
            type: 'p',
            text: 'Provoz dronů v celé EU řídí jednotná pravidla. Platí od **31. 12. 2020** a v Česku se podle nich létá stejně jako v Německu nebo ve Španělsku.',
          },
          {
            type: 'table',
            head: ['Předpis / instituce', 'Co dělá'],
            rows: [
              [
                '**Nařízení (EU) 2019/947**',
                'Pravidla **provozu**: kategorie, podkategorie, povinnosti pilota a provozovatele, registrace, zkoušky.',
              ],
              [
                '**Nařízení (EU) 2019/945**',
                '**Technické** požadavky na drony: třídy **C0–C6** a jejich štítky.',
              ],
              [
                '**EASA**',
                'Agentura EU pro bezpečnost letectví – připravuje pravidla a výklad (AMC/GM).',
              ],
              [
                '**ÚCL** (Úřad pro civilní letectví)',
                'Český úřad: registrace provozovatelů, online výcvik a testy pilotů, povolení, zeměpisné zóny.',
              ],
              [
                '**ŘLP ČR** (Řízení letového provozu)',
                'Technicky provozuje mapu **DroneMap** (dronemap.gov.cz) a koordinuje lety u řízených letišť.',
              ],
              [
                '**Zákon č. 49/1997 Sb.**',
                'Český zákon o civilním letectví – doplňuje evropská pravidla (např. pojištění, sankce).',
              ],
            ],
          },
          {
            type: 'p',
            text: '**Provozovatel** (operátor) je ten, kdo dron provozuje a odpovídá za něj (často majitel). **Dálkově řídící pilot** je ten, kdo dron právě řídí. U rekreačního létání jsi obvykle obojí zároveň.',
          },
          {
            type: 'key',
            items: [
              '2019/947 = jak se létá (provoz), 2019/945 = jak má být dron vyroben (třídy C0–C6).',
              'Pravidla platí v celé EU – registrace i certifikát pilota jsou uznávány ve všech členských státech.',
            ],
          },
        ],
      },
      {
        id: 'predpisy-kategorie',
        title: 'Kategorie provozu',
        blocks: [
          {
            type: 'p',
            text: 'Provoz se dělí do tří kategorií **podle rizika** – ne podle toho, jestli létáš pro zábavu nebo za peníze.',
          },
          {
            type: 'table',
            head: ['Kategorie', 'Riziko', 'Co je potřeba'],
            rows: [
              [
                '**Otevřená** (open)',
                'nízké',
                'Žádné povolení předem – stačí dodržet pravidla. Sem patří tvůj dron do 250 g.',
              ],
              [
                '**Specifická** (specific)',
                'střední',
                'Prohlášení podle standardního scénáře (STS) nebo provozní povolení od ÚCL na základě analýzy rizik.',
              ],
              [
                '**Certifikovaná** (certified)',
                'vysoké',
                'Certifikace jako u letadel – např. přeprava osob nebo nebezpečného nákladu.',
              ],
            ],
          },
          {
            type: 'p',
            text: 'Aby let patřil do **otevřené kategorie**, musí splnit všechny tyto podmínky:',
          },
          {
            type: 'list',
            items: [
              'Dron má **třídu C0–C4**, je **soukromě postavený**, nebo je to starší dron bez třídy splňující přechodná pravidla.',
              'Maximální vzletová hmotnost (**MTOM**) je **menší než 25 kg**.',
              'Létáš v **přímé viditelnosti (VLOS)** – nebo v režimu follow-me.',
              'Dron se drží nejvýše **120 m** od nejbližšího bodu zemského povrchu.',
              'Nelétáš **nad shromážděním osob**.',
              'Dron **nepřepravuje nebezpečné zboží** a **neshazuje žádný materiál**.',
            ],
          },
          {
            type: 'warn',
            text: 'Pokud některou podmínku otevřené kategorie nesplníš (např. let mimo dohled nebo výš než 120 m), už nejde o otevřenou kategorii a bez povolení takový let nesmíš provést.',
          },
        ],
      },
      {
        id: 'predpisy-podkategorie',
        title: 'Podkategorie A1, A2, A3',
        blocks: [
          {
            type: 'p',
            text: 'Otevřená kategorie má tři podkategorie. Rozhoduje hlavně to, **jak blízko lidí** smíš létat.',
          },
          {
            type: 'table',
            head: [
              '',
              'A1 – nad lidmi',
              'A2 – blízko lidí',
              'A3 – daleko od lidí',
            ],
            rows: [
              [
                'Drony',
                '**C0**, C1, starší drony **pod 250 g**',
                'C2',
                'C2, C3, C4, starší a soukromě postavené drony do 25 kg',
              ],
              [
                'Lidé',
                'C0: smíš přeletět nezúčastněné osoby (raději se tomu vyhni). C1: nepřelétávat je.',
                'min. **30 m** od nezúčastněných osob (**5 m** v režimu nízké rychlosti)',
                'v prostoru letu nesmí být nezúčastněné osoby',
              ],
              [
                'Zástavba',
                'bez omezení',
                'bez omezení',
                'min. **150 m** od obytných, obchodních, průmyslových a rekreačních oblastí',
              ],
              [
                'Pilot',
                'C0: přečíst návod. C1: online test A1/A3',
                'test A1/A3 + certifikát A2',
                'online test A1/A3',
              ],
            ],
          },
          {
            type: 'p',
            text: '**Nad shromážděním osob se nesmí létat v žádné podkategorii** – ani s dronem C0. Shromáždění je dav tak hustý, že by lidé nemohli uhnout (koncert, sportovní utkání, demonstrace, trh, pláž v sezóně).',
          },
          {
            type: 'tip',
            text: 'S dronem C0 (do 250 g) létáš v podkategorii **A1** – a samozřejmě smíš létat i v podmínkách A3, kde žádní lidé nejsou.',
          },
          {
            type: 'key',
            items: [
              'A1 = nad lidmi (malé drony), A2 = blízko lidí (30 m / 5 m), A3 = daleko od lidí (150 m od zástavby).',
              'Nad shromážděním osob nikdy.',
            ],
          },
        ],
      },
      {
        id: 'predpisy-registrace',
        title: 'Registrace provozovatele',
        blocks: [
          {
            type: 'p',
            text: 'Registruje se **provozovatel (osoba), ne dron**. Jedno registrační číslo pak použiješ pro všechny své drony.',
          },
          {
            type: 'p',
            text: 'Registrace je **povinná**, pokud tvůj dron:',
          },
          {
            type: 'list',
            items: [
              'má MTOM **250 g a více**, nebo',
              'má **kameru či jiný senzor**, který dokáže zachytit osobní údaje – **i když váží méně než 250 g** (výjimkou jsou jen hračky podle směrnice o bezpečnosti hraček), nebo',
              'by při nárazu do člověka mohl předat kinetickou energii **nad 80 J**.',
            ],
          },
          {
            type: 'warn',
            text: 'Většina dronů do 250 g má kameru → **registrace je pro tebe povinná**.',
          },
          {
            type: 'list',
            items: [
              'Registruješ se ve státě, kde máš **trvalé bydliště** (firma podle sídla) – v Česku online na portálu ÚCL **dron.caa.gov.cz**. Registrace je **zdarma**.',
              'Registrovat se smíš jen v **jednom** státě EU – registrace pak platí v **celé EU**.',
              'Dostaneš číslo ve tvaru **CZE + 13 znaků** (např. CZE87astrdge12k8) a k tomu **3 tajné znaky**.',
              'Veřejné číslo musíš **umístit na každý svůj dron** tak, aby bylo čitelné pouhým okem, když dron stojí na zemi (štítek, popisek, může být i QR kód). U velmi malého dronu stačí i v přístupném prostoru pro baterii.',
              'Tajné znaky na dron **nedáváš** – zadávají se jen do systému dálkové identifikace (Remote ID), pokud ji dron má.',
              'Když se údaje změní (adresa, pojištění…), musíš je **do 15 dnů** aktualizovat.',
            ],
          },
          {
            type: 'key',
            items: [
              'Registruje se provozovatel, ne dron.',
              'Dron pod 250 g s kamerou = registrace povinná.',
              'Číslo na každý dron, tajnou část ne.',
            ],
          },
        ],
      },
      {
        id: 'predpisy-pilot',
        title: 'Způsobilost a věk pilota',
        blocks: [
          {
            type: 'table',
            head: ['Situace', 'Co musí pilot mít'],
            rows: [
              [
                'Dron **C0** (A1)',
                'Seznámit se s **návodem výrobce**. Online test zákon nevyžaduje, ale ÚCL ho doporučuje – a pravidla musíš znát tak jako tak.',
              ],
              [
                'Dron **C1** (A1) nebo provoz v **A3**',
                '**Online výcvik + online test A1/A3**.',
              ],
              [
                'Dron **C2** v **A2**',
                'Test A1/A3 + praktický výcvik (prohlášení) + doplňkový teoretický test u ÚCL → **certifikát A2**.',
              ],
            ],
          },
          {
            type: 'table',
            head: ['Online test A1/A3 u ÚCL', ''],
            rows: [
              [
                'Kde',
                'portál **dron.caa.gov.cz** – nejdřív registrace pilota, pak online výcvik a test',
              ],
              [
                'Otázky',
                '**40 otázek**, každá má **4 možnosti** a jedna je správná',
              ],
              ['Úspěch', 'alespoň **75 %** = **30 správných**'],
              ['Čas', '**60 minut** – po uplynutí se test odešle automaticky'],
              ['Cena', '**zdarma**'],
              [
                'Neúspěch',
                'test můžeš opakovat; po druhém neúspěchu se musíš jako pilot znovu zaregistrovat',
              ],
              [
                'Výsledek',
                '**doklad o absolvování online výcviku** (přijde e-mailem), platí **5 let** v celé EU',
              ],
              [
                'Prodloužení',
                'nejdříve **180 dní před koncem platnosti** v profilu pilota – udržovací výcvik zakončený testem',
              ],
            ],
          },
          {
            type: 'p',
            text: 'Test pokrývá 9 oblastí: letecká bezpečnost, omezení vzdušného prostoru, letecké předpisy, omezení lidské výkonnosti, provozní postupy, obecné znalosti o UAS, soukromí a ochrana údajů, pojištění, ochrana před protiprávními činy. Přesně tyto oblasti najdeš v této aplikaci.',
          },
          {
            type: 'p',
            text: '**Minimální věk pilota** je v EU **16 let** a Česko ho nesnížilo. Bez věkové hranice smí podle nařízení létat:',
          },
          {
            type: 'list',
            items: [
              's dronem **C0, který je hračkou** (podle směrnice o hračkách),',
              's **vlastnoručně postaveným** dronem pod 250 g,',
              'pod **přímým dohledem** pilota, který podmínky splňuje.',
            ],
          },
          {
            type: 'p',
            text: 'Během letu musíš mít **doklad o způsobilosti u sebe** (stačí elektronicky). **Policie a ÚCL** smí podle zákona o civilním letectví požadovat prokázání totožnosti a dokladů, provést kontrolu na **alkohol a návykové látky** a nařídit **přerušení letu**.',
          },
          {
            type: 'key',
            items: [
              'Test: 40 otázek, 75 % (30 správně), platnost 5 let.',
              'Minimální věk 16 let (s výjimkami).',
              'Doklad mít při letu u sebe.',
            ],
          },
        ],
      },
      {
        id: 'predpisy-povinnosti',
        title: 'Povinnosti pilota a provozovatele',
        blocks: [
          { type: 'p', text: '**Dálkově řídící pilot** musí **před letem**:' },
          {
            type: 'list',
            items: [
              'být **způsobilý** – ne pod vlivem alkoholu, drog či léků, ne unavený nebo nemocný,',
              'mít **doklad o způsobilosti** a znát návod k dronu,',
              'získat aktuální informace o **zeměpisných zónách** v místě letu,',
              'zkontrolovat **okolí** – překážky, lidi, zvířata – a **počasí**,',
              'ověřit, že je dron v **provozuschopném stavu** a správně nastavený.',
            ],
          },
          { type: 'p', text: '**Během letu** musí:' },
          {
            type: 'list',
            items: [
              'udržovat dron v **přímé viditelnosti** a sledovat okolní vzdušný prostor,',
              'dát **přednost pilotovaným letadlům** a při nebezpečí let přerušit,',
              'nelétat v místech **zásahu záchranných složek** bez jejich souhlasu,',
              'dodržovat omezení zón a podkategorie.',
            ],
          },
          { type: 'p', text: '**Provozovatel** musí:' },
          {
            type: 'list',
            items: [
              'být **zaregistrován** a mít číslo na dronech,',
              'svěřit dron jen pilotovi s **odpovídající způsobilostí**,',
              'zajistit, aby dron měl aktuální software a funkční **Remote ID / geo-awareness** (pokud je má),',
              'mít **pojištění**, pokud je vyžadováno.',
            ],
          },
        ],
      },
      {
        id: 'predpisy-udalosti',
        title: 'Hlášení nehod a událostí',
        blocks: [
          {
            type: 'p',
            text: 'Některé události se musí ze zákona hlásit (nařízení (EU) č. **376/2014**). V otevřené kategorii to jsou hlavně:',
          },
          {
            type: 'list',
            items: [
              'událost, při které byl někdo **vážně zraněn nebo zemřel**,',
              'událost, do které bylo zapojeno **pilotované letadlo** (srážka, nebezpečné přiblížení).',
            ],
          },
          {
            type: 'p',
            text: 'V Česku se události hlásí **Ústavu pro odborné zjišťování příčin leteckých nehod (ÚZPLN)** – online formulářem na reporting.uzpln.cz, u nehod a vážných incidentů **ihned telefonicky** na pohotovostní linku ÚZPLN. Pokud jde o zranění, volej samozřejmě nejdřív **112**.',
          },
          {
            type: 'p',
            text: 'Některé zóny mají vlastní hlášení navíc – například u železnice se události, které mohou ovlivnit provoz na trati, hlásí i **Správě železnic**.',
          },
          {
            type: 'tip',
            text: 'Hlášení slouží ke zlepšení bezpečnosti, ne primárně k trestání. Dobrovolně můžeš hlásit i menší události.',
          },
        ],
      },
    ],
  },
  {
    id: 'technika',
    title: 'Dron a jeho technika',
    syllabus: 'Obecné znalosti o UAS',
    short: 'Součásti dronu, třída C0, letové režimy, baterie, rušení a údržba.',
    icon: 'cpu',
    color: '#7a5af5',
    sections: [
      {
        id: 'technika-soucasti',
        title: 'Z čeho se dron skládá',
        blocks: [
          {
            type: 'p',
            text: '**Bezpilotní systém (UAS)** = **bezpilotní letadlo (UA)** + **vybavení pro dálkové řízení** (ovladač, telefon s aplikací) + **datové spojení** mezi nimi (řídicí a povelové spojení, C2 link).',
          },
          {
            type: 'table',
            head: ['Součást', 'K čemu slouží'],
            rows: [
              [
                '**Letový řídicí počítač**',
                'Mozek dronu – udržuje stabilitu a zpracovává povely.',
              ],
              [
                '**IMU** (gyroskop + akcelerometr)',
                'Měří náklon a pohyb – bez něj by dron nebyl stabilní.',
              ],
              [
                '**GNSS** (GPS, Galileo…)',
                'Určuje polohu – drží dron na místě, umožňuje návrat domů.',
              ],
              ['**Kompas** (magnetometr)', 'Určuje, kam dron míří (směr).'],
              ['**Barometr**', 'Měří výšku podle tlaku vzduchu.'],
              [
                '**Senzory překážek**',
                'Kamery/ultrazvuk/ToF pro vyhýbání se překážkám (nefungují vždy a všude).',
              ],
              [
                '**Motory, regulátory (ESC), vrtule**',
                'Pohon. Otáčky jednotlivých motorů řídí pohyb dronu.',
              ],
              [
                '**Baterie** (Li-Po / Li-ion)',
                'Zdroj energie – nejcitlivější a nejnebezpečnější část.',
              ],
              ['**Kamera a gimbal**', 'Snímání obrazu a stabilizace kamery.'],
            ],
          },
          {
            type: 'tip',
            text: 'Výška na displeji je obvykle **výška nad místem vzletu** (z barometru), ne nad terénem pod dronem.',
          },
        ],
      },
      {
        id: 'technika-tridy',
        title: 'Třídy C0–C6 a co znamená C0',
        blocks: [
          {
            type: 'p',
            text: 'Třídu poznáš podle **štítku na dronu** (např. „C0" v rámečku). Výrobce tím potvrzuje, že dron splňuje technické požadavky nařízení 2019/945.',
          },
          {
            type: 'table',
            head: ['Třída', 'Hmotnost', 'Podkategorie'],
            rows: [
              ['**C0**', '< 250 g', 'A1 (i A3)'],
              ['**C1**', '< 900 g (nebo energie nárazu < 80 J)', 'A1 (i A3)'],
              ['**C2**', '< 4 kg', 'A2 (i A3)'],
              ['**C3**', '< 25 kg', 'A3'],
              ['**C4**', '< 25 kg, bez automatiky (modely)', 'A3'],
              ['**C5, C6**', '< 25 kg', 'specifická kategorie (STS)'],
            ],
          },
          { type: 'p', text: '**Požadavky na třídu C0:**' },
          {
            type: 'list',
            items: [
              'MTOM **menší než 250 g** včetně nákladu (třeba i ochrany vrtulí nebo přídavné baterie!),',
              'maximální rychlost **19 m/s** (cca 68 km/h),',
              'výška omezená na **120 m** nad místem vzletu (nebo nastavitelný limit),',
              'bezpečně ovladatelný, bez ostrých hran, napájení do 24 V,',
              's **návodem k použití** a informačním letákem EASA.',
            ],
          },
          {
            type: 'warn',
            text: 'Když na dron C0 přidáš příslušenství a překročíš 250 g, už **nejde o C0** – platí pro něj přísnější pravidla.',
          },
          {
            type: 'p',
            text: '**Starší drony bez třídy** (uvedené na trh před 1. 1. 2024) smí od roku 2024 létat jen: pod 250 g v podkategorii **A1**, těžší v **A3**.',
          },
        ],
      },
      {
        id: 'technika-rezimy',
        title: 'Letové režimy a návrat domů',
        blocks: [
          {
            type: 'table',
            head: ['Režim', 'Jak se dron chová'],
            rows: [
              [
                '**GNSS / P-mode** (běžný)',
                'Drží polohu podle satelitů – když pustíš páky, zůstane stát na místě.',
              ],
              [
                '**ATTI** (při ztrátě GNSS)',
                'Drží jen výšku a náklon, **ne polohu** – vítr ho unáší. Musíš ho aktivně řídit.',
              ],
              [
                '**Návrat domů (RTH)**',
                'Dron se vrátí na zaznamenaný **domovský bod** a přistane.',
              ],
              [
                '**Follow-me**',
                'Dron automaticky sleduje pilota. Smí se vzdálit nejvýš **50 m**.',
              ],
            ],
          },
          { type: 'p', text: '**RTH se spustí:**' },
          {
            type: 'list',
            items: [
              'při **ztrátě signálu** z ovladače (failsafe),',
              'při **nízkém stavu baterie**,',
              'ručně tlačítkem.',
            ],
          },
          {
            type: 'warn',
            text: 'Před vzletem počkej, až dron **zaznamená domovský bod**, a nastav **výšku RTH nad nejvyšší překážky** v okolí (stromy, budovy). Jinak může dron při návratu narazit.',
          },
          {
            type: 'tip',
            text: 'Pozor na orientaci: když dron letí **směrem k tobě**, ovládání doleva/doprava je obrácené vůči tvému pohledu.',
          },
        ],
      },
      {
        id: 'technika-baterie',
        title: 'Baterie Li-Po',
        blocks: [
          {
            type: 'p',
            text: 'Li-Po a Li-ion baterie mají vysokou kapacitu, ale při špatném zacházení můžou **začít hořet**.',
          },
          {
            type: 'list',
            items: [
              'Nabíjej **pod dohledem**, na nehořlavém povrchu a originální nabíječkou.',
              '**Nafouknutou, poškozenou nebo přehřátou** baterii nepoužívej a odevzdej k recyklaci.',
              'Pro skladování nech baterii nabitou na **cca 40–60 %** (skladovací napětí), ne plnou ani úplně vybitou.',
              'Nenechávej baterie v rozpáleném autě ani na mrazu.',
              '**V zimě** se kapacita rychle snižuje – baterie před letem zahřej a počítej s kratším letem.',
              'Nevybíjej baterii úplně – vracej se s **rezervou** (typicky 20–30 %).',
              'V letadle převážej baterie v **příručním zavazadle**.',
            ],
          },
          {
            type: 'warn',
            text: 'Hořící Li-Po baterii nehas vodou v malém množství – nech ji vyhořet v bezpečí, zamez šíření (písek, nehořlavá nádoba) a volej 150/112.',
          },
        ],
      },
      {
        id: 'technika-ruseni',
        title: 'Rušení signálu, GNSS a kompas',
        blocks: [
          {
            type: 'list',
            items: [
              '**Kovové konstrukce, železobeton, elektrické vedení, vysílače** mohou rušit **kompas** → dron může nečekaně uletět do strany nebo kroužit.',
              '**GNSS** je slabší mezi vysokými budovami, v údolí, pod stromy nebo u stěn (odražený signál). Pak dron přechází do režimu ATTI.',
              '**Rádiový signál** z ovladače blokují překážky (budovy, kopce, stromy) – drž dron v přímém výhledu.',
              'Ve městech je pásmo **2,4 / 5,8 GHz** přeplněné Wi-Fi sítěmi → kratší dosah.',
              '**Kalibraci kompasu** dělej jen když ji aplikace vyžaduje, a to **daleko od kovů** (auta, mříže, klíče v kapse).',
              'Vysoký **index Kp** (geomagnetická aktivita) může zhoršit přesnost GNSS a kompasu.',
            ],
          },
          {
            type: 'tip',
            text: 'Antény ovladače natoč podle návodu – obvykle **bokem k dronu**, ne špičkou na něj.',
          },
        ],
      },
      {
        id: 'technika-udrzba',
        title: 'Údržba a aktualizace',
        blocks: [
          {
            type: 'list',
            items: [
              'Před každým letem zkontroluj **vrtule** – prasklé nebo ohnuté hned vyměň.',
              'Kontroluj **rám, motory** (volně se točí, nejsou zanesené), **gimbal** a krytky.',
              '**Firmware** aktualizuj z oficiálních zdrojů – a v klidu doma, ne na místě těsně před letem.',
              'Po aktualizaci udělej **krátký zkušební let**.',
              'Udržuj aktuální **mapy a databáze zón** v aplikaci.',
              'Veď si jednoduchý **deník letů** – pomůže ti odhalit opakované problémy.',
            ],
          },
          {
            type: 'p',
            text: 'Dron musíš provozovat **podle návodu výrobce** – včetně limitů rychlosti větru, teploty a hmotnosti.',
          },
        ],
      },
    ],
  },
  {
    id: 'prostor',
    title: 'Vzdušný prostor a zóny',
    syllabus: 'Omezení vzdušného prostoru',
    short:
      'Výška 120 m, zóny LKR311–320, DroneMap, město, letiště a přednost letadel.',
    icon: 'map',
    color: '#0e9f8e',
    sections: [
      {
        id: 'prostor-vyska',
        title: 'Výška 120 m a jak ji měřit',
        blocks: [
          {
            type: 'p',
            text: 'V otevřené kategorii smíš létat nejvýše **120 m od nejbližšího bodu zemského povrchu**.',
          },
          {
            type: 'list',
            items: [
              'Měří se **od terénu pod dronem / nejbližšího bodu povrchu**, ne od místa vzletu.',
              'Když startuješ z **kopce** a letíš nad údolí, tvoje skutečná výška nad terénem **roste**, i když displej ukazuje pořád stejné číslo.',
              'Když letíš **do kopce**, výška nad terénem klesá – pozor na srážku se svahem.',
              'Výjimka: u **umělé překážky vyšší než 105 m** smíš na žádost jejího vlastníka létat **až 15 m nad ní**, ale jen do **50 m** vodorovně od ní.',
            ],
          },
          {
            type: 'tip',
            text: 'Pilotovaná letadla létají mimo vzlety a přistání obvykle nad 150 m (500 ft). Limit 120 m vytváří bezpečnostní rezervu. Vrtulníky, kluzáky, paraglidy, balony nebo letadla na postřiky ale létají i níž!',
          },
          {
            type: 'key',
            items: [
              '120 m od nejbližšího bodu zemského povrchu.',
              'Displej ukazuje výšku nad místem vzletu.',
              'Překážka > 105 m: až 15 m nad ni, do 50 m od ní, na žádost vlastníka.',
            ],
          },
        ],
      },
      {
        id: 'prostor-zony',
        title: 'Zeměpisné zóny UAS',
        blocks: [
          {
            type: 'p',
            text: 'Každý stát vymezuje **zeměpisné zóny UAS** – oblasti, kde je létání **zakázané, omezené** nebo naopak **usnadněné**. Typicky jde o:',
          },
          {
            type: 'list',
            items: [
              'okolí **letišť** a heliportů,',
              '**vojenské** prostory,',
              '**vězení, jaderné elektrárny** a jiná citlivá místa,',
              'vládní budovy a historická centra,',
              '**národní parky** a chráněná území (ochrana přírody).',
            ],
          },
          {
            type: 'p',
            text: 'Zóny se mohou **dočasně měnit** – kvůli návštěvě státníka, leteckému dni nebo zásahu. Proto se mapa kontroluje **před každým letem**, ne jednou za čas.',
          },
          {
            type: 'warn',
            text: 'Za dodržení zón odpovídáš **ty** – ne aplikace výrobce. Geo-awareness v dronu je jen pomůcka a nemusí mít aktuální data.',
          },
        ],
      },
      {
        id: 'prostor-cz',
        title: 'Zóny v Česku a DroneMap',
        blocks: [
          {
            type: 'p',
            text: 'Oficiální mapa zón pro Česko je **DroneMap** (**dronemap.gov.cz**). Od **1. 9. 2025** nahradila dřívější aplikaci Dronview. Provozuje ji ÚCL spolu s ŘLP ČR a slouží k **plánování letu** i k **vyznačení letu** tam, kde to zóna vyžaduje.',
          },
          {
            type: 'table',
            head: ['Zkratka', 'Význam'],
            rows: [
              [
                '**LKP**',
                'Zakázaný prostor (Prohibited) – létat nelze, výjimku dává jen ÚCL.',
              ],
              [
                '**LKR**',
                'Omezený prostor (Restricted) – let jen za stanovených podmínek.',
              ],
              [
                '**LKD**',
                'Nebezpečný prostor (Danger) – probíhá tu nebezpečná činnost (např. střelby).',
              ],
              ['**CTR**', 'Řízený okrsek kolem řízeného letiště.'],
              ['**ATZ**', 'Letištní provozní zóna neřízeného letiště.'],
              [
                '**TRA / TSA**',
                'Dočasně rezervovaný / vyhrazený prostor (např. pro armádu) – platí, když je aktivní.',
              ],
            ],
          },
          {
            type: 'p',
            text: 'Pro drony platí v Česku soustava zón **LKR310 – LKR320**. LKR310 pokrývá celé území a na něj navazují podrobné zóny:',
          },
          {
            type: 'table',
            head: ['Zóna', 'Co chrání'],
            rows: [
              ['**LKR311**', 'železnice'],
              ['**LKR312**', 'elektrárny a elektrické vedení'],
              ['**LKR313**', 'vodní zdroje'],
              ['**LKR314**', 'řízené okrsky letišť (CTR, i vojenské MCTR)'],
              [
                '**LKR315**',
                'neřízená letiště (ATZ), plochy pro ultralighty, heliporty a další místa veřejného zájmu',
              ],
              ['**LKR316**', '**hustě osídlené oblasti (HOP)** – města a obce'],
              ['**LKR317**', 'silnice'],
              ['**LKR318**', 'národní parky a chráněná území'],
              ['**LKR319**', 'místa důležitá pro obranu státu'],
              [
                '**LKR320**',
                'rozšíření existujících LKP, LKR, LKD, TSA/TRA a dočasných omezení (NOTAM) i na drony',
              ],
            ],
          },
          {
            type: 'p',
            text: 'Dočasná omezení se vyhlašují zprávou **NOTAM** (Notice to Airmen) – DroneMap je zobrazuje v mapě.',
          },
          {
            type: 'warn',
            text: 'V řadě zón (město, vnitřní část CTR, železnice, okolí heliportů) musíš let předem **vyznačit v DroneMap**. Platí to pro všechny drony, jejichž provozovatel se musí registrovat – tedy **i pro tvůj dron do 250 g s kamerou**.',
          },
          {
            type: 'tip',
            text: 'Na cizím pozemku potřebuješ ke vzletu a přistání **souhlas vlastníka** – to už není letecké pravidlo, ale občanské právo.',
          },
        ],
      },
      {
        id: 'prostor-mesto',
        title: 'Létání ve městě (LKR316 – HOP)',
        blocks: [
          {
            type: 'p',
            text: 'Hustě osídlené oblasti (**HOP**) tvoří zónu **LKR316**. Pro let v podkategorii A1 – tedy i s dronem do 250 g – tu platí navíc tři podmínky:',
          },
          {
            type: 'steps',
            items: [
              '**Pravidlo 1:1** – oblast letu plánuješ s rezervou alespoň tak velkou, jak vysoko letíš. Letíš-li ve výšce 20 m, musí mít oblast provozu hranici alespoň 20 m do všech stran.',
              '**Posouzení místa** – před letem musíš důvodně očekávat, že **nepřeletíš žádnou nezúčastněnou osobu**. Zohledni ulice, chodníky, cyklostezky a denní dobu. Za nezúčastněné se počítají i lidé **v autech a za okny budov**.',
              '**Vyznačení v DroneMap** – oblast letu, výšku, čas, typ dronu a registrační číslo provozovatele.',
            ],
          },
          {
            type: 'p',
            text: 'Když přes oblast nečekaně projde člověk, **zkrať přelet** na minimum – odleť tak, aby se vzdálenost zvětšovala, nebo přesuň dron nad místo, kde nikdo není.',
          },
          {
            type: 'tip',
            text: 'Podmínky HOP se nevztahují na drony, jejichž provozovatel se registrovat nemusí (pod 250 g bez kamery, hračky).',
          },
        ],
      },
      {
        id: 'prostor-letiste',
        title: 'Letiště, železnice a další zóny',
        blocks: [
          {
            type: 'p',
            text: '**Řízená letiště (LKR314 – CTR)** – v DroneMap je kolem nich **mřížka s maximálními výškami**:',
          },
          {
            type: 'list',
            items: [
              '**Vnější část CTR**: do výšky uvedené ve čtverci mřížky smíš létat bez dalších podmínek. Nad ni jen po koordinaci s řízením letového provozu a s vyznačením v DroneMap.',
              '**Vnitřní část CTR** (blízko letiště a v prodloužení vzletové a přistávací dráhy): let musíš **vždy vyznačit v DroneMap**, nad výšku mřížky jen po koordinaci s letovými službami a provozovatelem letiště.',
              '**Vojenská letiště (MCTR)** – ve vnitřní části je vždy potřeba souhlas provozovatele a koordinace s vojenským řízením.',
            ],
          },
          {
            type: 'p',
            text: '**Neřízená letiště a heliporty (LKR315)** – v ATZ do výšky mřížky; u ploch pro ultralehká letadla a heliportů je nutná koordinace nebo vyznačení letu a v jejich okolí zvýšená pozornost (vrtulníky, ultralighty).',
          },
          {
            type: 'p',
            text: '**Železnice (LKR311)** – těsně nad tratí (do 5 m od koleje) smíš jen rychle **přeletět ve výšce alespoň 30 m**. Při letu blíž než 60 m od trati musíš let vyznačit v DroneMap a mít přehled o trati alespoň **500 m na obě strany**, kde nesmí jet žádný vlak.',
          },
          {
            type: 'p',
            text: '**Národní parky a chráněná území (LKR318)** – kromě leteckých pravidel platí i ochrana přírody. Let může být zakázaný nebo vyžadovat souhlas správy území.',
          },
          {
            type: 'key',
            items: [
              'Před každým letem: DroneMap → zóny, výšky, NOTAM, povinnost vyznačit let.',
              'Výšku z mřížky u letiště nikdy nepřekračuj bez koordinace.',
            ],
          },
        ],
      },
      {
        id: 'prostor-letadla',
        title: 'Pilotovaná letadla a přednost',
        blocks: [
          {
            type: 'p',
            text: '**Pilotovaná letadla mají vždy přednost.** Dron je malý, pilot letadla ho prakticky nemá šanci vidět.',
          },
          {
            type: 'steps',
            items: [
              'Slyšíš nebo vidíš letadlo či vrtulník?',
              'Okamžitě **klesni** do bezpečné nízké výšky a vzdal se z jeho dráhy.',
              'Pokud je to nutné, **přistaň** a počkej, až odletí.',
            ],
          },
          {
            type: 'list',
            items: [
              'Nízko létají hlavně **vrtulníky** (záchranka, policie, armáda), **kluzáky, paraglidy, balony** a **zemědělská letadla**.',
              'Záchranný vrtulník může přistát kdekoli – u nehody, na louce, na silnici.',
              'Srážka dronu s letadlem může být **fatální** – i malý dron umí poškodit čelní sklo nebo rotor.',
            ],
          },
        ],
      },
      {
        id: 'prostor-zachranari',
        title: 'Zásahy záchranných složek',
        blocks: [
          {
            type: 'p',
            text: 'Nelétej **v blízkosti ani uvnitř míst**, kde probíhá zásah **záchranných složek** (hasiči, záchranka, policie) – pokud k tomu nemáš jejich **výslovný souhlas**.',
          },
          {
            type: 'list',
            items: [
              'Tvůj dron může ohrozit **záchranný vrtulník** nebo hasicí letadlo.',
              'Záchranáři mohou vlastní drony používat k průzkumu – tvůj by jim překážel.',
              'Natáčení nehod a zraněných lidí je i **zásahem do soukromí**.',
            ],
          },
          {
            type: 'warn',
            text: 'Když už letíš a začne poblíž zásah, **okamžitě přistaň** a uvolni prostor.',
          },
        ],
      },
    ],
  },
  {
    id: 'bezpecnost',
    title: 'Letecká bezpečnost',
    syllabus: 'Letecká bezpečnost',
    short:
      'Rizika ve vzduchu a na zemi, přímá viditelnost, lidé a nouzové situace.',
    icon: 'shield-check',
    color: '#e0702b',
    sections: [
      {
        id: 'bezpecnost-rizika',
        title: 'Rizika ve vzduchu a na zemi',
        blocks: [
          {
            type: 'p',
            text: 'Každý let nese dvě hlavní rizika: **riziko ve vzduchu** (srážka s pilotovaným letadlem) a **riziko na zemi** (zranění lidí, škoda na majetku).',
          },
          {
            type: 'p',
            text: 'Nebezpečnost dronu určuje hlavně **kinetická energie** = ½ · m · v². Rychlost se počítá **na druhou**, takže dvojnásobná rychlost znamená **čtyřnásobnou** energii nárazu.',
          },
          {
            type: 'tip',
            text: 'I dron do 250 g letící 19 m/s má energii kolem 45 J – to stačí na vážné zranění oka nebo hlavy. Rotující vrtule umí pořezat.',
          },
          {
            type: 'list',
            items: [
              'Riziko na zemi snížíš tím, že **nelétáš nad lidmi**, držíš odstup a letíš nízkou rychlostí poblíž osob.',
              'Riziko ve vzduchu snížíš dodržením **120 m**, zón a **neustálým sledováním oblohy**.',
              'Nezapomeň na **zvířata** – hospodářská zvířata se mohou splašit, ptáci mohou dron napadnout.',
            ],
          },
        ],
      },
      {
        id: 'bezpecnost-vlos',
        title: 'Přímá viditelnost (VLOS) a pozorovatel',
        blocks: [
          {
            type: 'p',
            text: '**VLOS** (Visual Line of Sight) = dron vidíš **vlastníma očima, bez pomůcek** (dioptrické brýle nebo čočky jsou v pořádku, dalekohled ne). Musíš rozeznat jeho **polohu a orientaci** a vidět okolí, abys předešel srážce.',
          },
          {
            type: 'list',
            items: [
              'Malý dron přestaneš spolehlivě vidět už na **pár stovek metrů** – dosah ovladače je mnohem větší, ale **to neznamená, že tam smíš letět**.',
              'Létání jen podle obrazu z kamery nebo v **FPV brýlích** není VLOS.',
              'S FPV brýlemi smíš létat, jen když vedle tebe stojí **pozorovatel**, který dron vidí přímo a okamžitě tě varuje.',
              'Pozorovatel musí stát **vedle pilota** a komunikovat s ním přímo (bez vysílaček).',
              'Výjimkou z VLOS je režim **follow-me** (max. 50 m od pilota).',
            ],
          },
          {
            type: 'warn',
            text: 'Když dron **ztratíš z dohledu**, okamžitě ho přibliž nebo nech vrátit, dokud ho znovu neuvidíš.',
          },
        ],
      },
      {
        id: 'bezpecnost-lide',
        title: 'Lidé: nezúčastnění, zúčastnění, shromáždění',
        blocks: [
          {
            type: 'table',
            head: ['Pojem', 'Význam'],
            rows: [
              [
                '**Zúčastněná osoba**',
                'Výslovně souhlasila s účastí na letu, zná rizika a ví, co dělat v nouzi (např. kamarád, kterého natáčíš a který byl poučen).',
              ],
              [
                '**Nezúčastněná osoba**',
                'Kdokoli jiný – kolemjdoucí, cyklisté, lidé v parku. Nemá o letu tušení nebo nesouhlasila.',
              ],
              [
                '**Shromáždění osob**',
                'Hustý dav, ze kterého by lidé **nemohli utéct** – koncert, festival, zápas, demonstrace, trh.',
              ],
            ],
          },
          {
            type: 'list',
            items: [
              'S dronem **C0** smíš přeletět nezúčastněnou osobu, ale **přelet minimalizuj** a nikdy nad ní nevis.',
              'S dronem **C1** se přeletu nezúčastněných osob vyhýbej úplně.',
              'Nad **shromážděním** osob se nelétá nikdy.',
              'Pozor na lidi, kteří se k místu letu **přiblíží během letu** – jsi povinen reagovat.',
            ],
          },
        ],
      },
      {
        id: 'bezpecnost-noc',
        title: 'Let v noci a za zhoršené viditelnosti',
        blocks: [
          {
            type: 'list',
            items: [
              'V noci se dron v otevřené kategorii létat smí, ale musíš ho pořád mít v **přímé viditelnosti**.',
              'Drony tříd C1–C3 musí mít **zelené zábleskové světlo**, které musí být při nočním letu **zapnuté**.',
              'V noci špatně odhadneš **vzdálenost a orientaci** dronu, nevidíš dráty, větve ani překážky.',
              'Senzory překážek ve tmě často **nefungují**.',
              'V mlze, hustém dešti nebo sněžení nelétej – ztratíš dron z dohledu a elektronika může zvlhnout.',
            ],
          },
          {
            type: 'tip',
            text: 'Místo pro noční let si **projdi za světla** – překážky a dráty uvidíš jen ve dne.',
          },
        ],
      },
      {
        id: 'bezpecnost-nouze',
        title: 'Nouzové situace',
        blocks: [
          {
            type: 'table',
            head: ['Situace', 'Co dělat'],
            rows: [
              [
                '**Ztráta signálu**',
                'Nepanikař, natoč antény, jdi na volné místo. Dron by měl spustit RTH – sleduj ho.',
              ],
              [
                '**Ztráta GNSS (ATTI)**',
                'Dron začne driftovat s větrem → řiď ho ručně, drž ho blízko a přistaň.',
              ],
              [
                '**Slabá baterie**',
                'Ihned se vrať. Při kritickém stavu přistaň na nejbližším bezpečném místě, i mimo domovský bod.',
              ],
              [
                '**Blíží se letadlo**',
                'Klesni, uhni z dráhy, případně přistaň.',
              ],
              [
                '**Dron nereaguje / uletí (fly-away)**',
                'Zkus RTH, zaznamenej poslední polohu. Hrozí-li ohrožení letiště nebo lidí, volej **112**.',
              ],
              [
                '**Lidé pod dronem**',
                'Uhni stranou nad volné místo, zpomal, případně přistaň.',
              ],
            ],
          },
          {
            type: 'p',
            text: 'Nouzové postupy si **promysli předem** – kam můžeš bezpečně nouzově přistát, kudy povede návrat.',
          },
        ],
      },
    ],
  },
  {
    id: 'postupy',
    title: 'Provozní postupy',
    syllabus: 'Provozní postupy',
    short:
      'Plánování, počasí, předletová kontrola, průběh letu a co po přistání.',
    icon: 'clipboard-check',
    color: '#d64a7c',
    sections: [
      {
        id: 'postupy-planovani',
        title: 'Plánování letu',
        blocks: [
          {
            type: 'steps',
            items: [
              '**Účel** – co chceš natočit, kudy poletíš.',
              '**Zóny** – zkontroluj DroneMap a aktuální NOTAM; kde je to potřeba, **vyznač let** v DroneMap.',
              '**Místo** – překážky, dráty, stromy, lidé, zvířata, silnice, vhodné místo pro vzlet a nouzové přistání.',
              '**Souhlasy** – vlastník pozemku, správa chráněného území, organizátor akce.',
              '**Počasí** – vítr (i ve výšce), srážky, teplota, viditelnost, západ slunce.',
              '**Technika** – nabité baterie (i ovladač a telefon), aktualizace staženy předem, volné místo na kartě.',
              '**Doklady** – registrační číslo na dronu, doklad o způsobilosti, pojištění.',
            ],
          },
          {
            type: 'tip',
            text: 'Prohlídni si místo nejdřív v mapě (satelitní snímek) a pak **na místě** – mapa neukáže nové dráty ani lidi.',
          },
        ],
      },
      {
        id: 'postupy-pocasi',
        title: 'Počasí',
        blocks: [
          {
            type: 'table',
            head: ['Vliv', 'Na co dát pozor'],
            rows: [
              [
                '**Vítr**',
                'Ve výšce je obvykle **silnější** než u země. Dron musí mít rezervu na návrat **proti větru** – drž se limitů výrobce.',
              ],
              [
                '**Nárazy a turbulence**',
                'Za budovami, stromy a hranami terénu vznikají víry (na **závětrné straně**).',
              ],
              [
                '**Teplota**',
                'Chlad = **kratší výdrž** baterie a riziko náhlého poklesu napětí. Horko = přehřívání.',
              ],
              [
                '**Srážky a vlhkost**',
                'Většina dronů **není vodotěsná** – déšť, mlha a sníh mohou zničit elektroniku.',
              ],
              [
                '**Námraza**',
                'Za teplot kolem 0 °C a vlhka může na vrtulích vzniknout námraza → ztráta vztlaku.',
              ],
              ['**Viditelnost**', 'Mlha, opar a soumrak ztěžují VLOS.'],
              [
                '**Termika**',
                'V létě stoupavé proudy nad rozpáleným povrchem mohou dronem házet.',
              ],
            ],
          },
          {
            type: 'warn',
            text: 'Pokud vítr překračuje limity výrobce, **nelétej**. Malé drony do 250 g jsou ve větru zvlášť náchylné.',
          },
        ],
      },
      {
        id: 'postupy-predletova',
        title: 'Předletová kontrola',
        blocks: [
          {
            type: 'steps',
            items: [
              'Vizuální kontrola: **vrtule** bez prasklin, rám, motory, **sundaná krytka gimbalu**.',
              'Baterie dronu a ovladače **nabité a dobře zacvaknuté**.',
              '**Zapni nejdřív ovladač, potom dron.**',
              'Zkontroluj v aplikaci stav **kompasu, IMU a GNSS** (dostatek satelitů).',
              'Počkej, až se zaznamená **domovský bod**.',
              'Nastav **výšku RTH** a reakci na ztrátu signálu.',
              'Ověř, že místo vzletu je volné a lidé v okolí vědí, co děláš.',
              'Po vzletu chvíli **vis ve výšce 2–3 m** a ověř, že dron reaguje správně.',
            ],
          },
          {
            type: 'key',
            items: [
              'Zapínání: ovladač → dron. Vypínání: dron → ovladač.',
              'Domovský bod zaznamenat před vzletem.',
            ],
          },
        ],
      },
      {
        id: 'postupy-let',
        title: 'Během letu',
        blocks: [
          {
            type: 'list',
            items: [
              'Dívej se hlavně **na dron**, ne jen na displej.',
              'Sleduj **baterii** – vracej se včas, s rezervou (vítr na zpáteční cestě!).',
              'Sleduj **oblohu** – letadla, vrtulníky, ptáky.',
              'Drž odstup od lidí, budov, drátů a stromů.',
              'Pozor na **odrazné plochy a vodu** – senzory a GNSS nad vodou fungují hůř.',
              'Při ztrátě orientace **otoč dron čelem od sebe** (pak ovládání odpovídá tvému pohledu).',
              'Pokud nastane cokoliv nečekaného – **přeruš let** a přistaň.',
            ],
          },
        ],
      },
      {
        id: 'postupy-poletu',
        title: 'Po přistání',
        blocks: [
          {
            type: 'steps',
            items: [
              'Počkej, až se zastaví vrtule, a **vypni nejdřív dron, potom ovladač**.',
              'Zkontroluj dron, vrtule a baterii (teplota, nafouknutí).',
              'Zapiš si let do deníku (místo, čas, problémy).',
              'Baterie nech vychladnout, teprve pak nabíjej; na delší dobu ulož ve skladovacím stavu.',
              'Ulož nebo smaž záznamy, které by mohly zasahovat do soukromí ostatních.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'clovek',
    title: 'Lidský faktor',
    syllabus: 'Omezení lidské výkonnosti',
    short: 'Únava, alkohol, vnímání vzdálenosti, pozornost a rozhodování.',
    icon: 'brain',
    color: '#c2410c',
    sections: [
      {
        id: 'clovek-zpusobilost',
        title: 'Jsi způsobilý létat?',
        blocks: [
          {
            type: 'p',
            text: 'Nesmíš létat **pod vlivem alkoholu, drog nebo léků**, které snižují pozornost, ani když jsi **unavený, nemocný nebo zraněný**.',
          },
          {
            type: 'p',
            text: 'Užitečná pomůcka je kontrolní seznam **IMSAFE**:',
          },
          {
            type: 'table',
            head: ['', 'Otázka'],
            rows: [
              ['**I** – Illness', 'Nejsem nemocný?'],
              ['**M** – Medication', 'Neberu léky, které ovlivňují pozornost?'],
              ['**S** – Stress', 'Nejsem ve stresu nebo rozrušený?'],
              ['**A** – Alcohol', 'Nepil jsem alkohol?'],
              ['**F** – Fatigue', 'Jsem odpočatý?'],
              ['**E** – Eating', 'Najedl a napil jsem se?'],
            ],
          },
          {
            type: 'tip',
            text: 'Alkohol zhoršuje reakce i úsudek a v těle přetrvává dlouho. Nejbezpečnější je **nulová tolerance**.',
          },
        ],
      },
      {
        id: 'clovek-vnimani',
        title: 'Vnímání, orientace a vzdálenost',
        blocks: [
          {
            type: 'list',
            items: [
              '**Vzdálenost a výšku dronu odhadneš špatně** – malý dron vypadá dál, než je, a proti obloze nevidíš hloubku.',
              'Těžko poznáš, jestli je dron **před nebo za překážkou** (strom, sloup).',
              '**Orientace** dronu se na dálku ztrácí → můžeš řídit opačně.',
              '**Slunce** v zádech dronu tě oslní – plánuj let tak, abys neletěl proti slunci.',
              'Obraz z kamery má **zpoždění** a zkreslení, a širokoúhlý objektiv dělá překážky vzdálenější.',
              'Hluk dronu přehluší přilétající **letadlo** – sleduj oblohu i očima.',
            ],
          },
          {
            type: 'warn',
            text: 'Dlouhé koukání do displeje (**head-down**) = nevidíš okolí. Pravidelně zvedej oči k dronu.',
          },
        ],
      },
      {
        id: 'clovek-pozornost',
        title: 'Pozornost, stres a rozhodování',
        blocks: [
          {
            type: 'list',
            items: [
              '**Rozptýlení** – telefonáty, zvědaví kolemjdoucí, notifikace. Nastav telefon do režimu nerušit.',
              '**Přetížení** – když toho děláš moc najednou (řízení, kamera, sledování okolí), roste riziko chyby. Pomůže **pozorovatel**.',
              '**Přehnaná sebedůvěra** – „to dám", „už jsem to dělal stokrát".',
              '**Tlak okolí** – kamarádi chtějí „ještě jeden záběr", ale baterie dochází.',
              '**Získat záběr za každou cenu** – nejčastější důvod, proč piloti poruší pravidla.',
              '**Únava a dehydratace** – zhoršují soustředění, hlavně v horku.',
            ],
          },
          {
            type: 'tip',
            text: 'Nastav si **osobní limity** předem (min. baterie pro návrat, max. vítr) a v terénu je neměň.',
          },
        ],
      },
    ],
  },
  {
    id: 'soukromi',
    title: 'Soukromí a osobní údaje',
    syllabus: 'Soukromí a ochrana osobních údajů',
    short: 'GDPR, právo na podobu, natáčení lidí a zveřejňování záběrů.',
    icon: 'eye-off',
    color: '#4f46e5',
    sections: [
      {
        id: 'soukromi-gdpr',
        title: 'GDPR a osobní údaje',
        blocks: [
          {
            type: 'p',
            text: 'Fotka nebo video, na kterém lze **identifikovat člověka** (obličej, SPZ, dům s adresou), obsahuje **osobní údaje**. Jejich zpracování upravuje **GDPR** (nařízení (EU) 2016/679).',
          },
          {
            type: 'list',
            items: [
              'Čistě **osobní nebo domácí** použití (rodinné video pro sebe) pod GDPR většinou nespadá.',
              '**Zveřejnění** záběrů na internetu nebo jejich komerční využití už ano.',
              'Natáčíš jen to, co **opravdu potřebuješ** (minimalizace dat).',
              'Záznamy **zabezpeč** a nepotřebné **smaž**.',
              'Lidé mají právo vědět, že je natáčíš, a žádat výmaz.',
              'Dozorovým úřadem je v Česku **Úřad pro ochranu osobních údajů (ÚOOÚ)**.',
            ],
          },
          {
            type: 'tip',
            text: 'Kvůli tomu, že kamera může zachytit osobní údaje, se musí registrovat i provozovatelé dronů pod 250 g s kamerou.',
          },
        ],
      },
      {
        id: 'soukromi-podoba',
        title: 'Právo na podobu a soukromí',
        blocks: [
          {
            type: 'p',
            text: '**Občanský zákoník** (§ 84 a dále) chrání podobu a soukromí člověka. Zachytit a zveřejnit podobu člověka lze obecně jen **s jeho svolením** (výjimky existují např. pro zpravodajství nebo když je člověk jen nevýznamnou součástí davu či krajiny).',
          },
          {
            type: 'list',
            items: [
              'Nenahlížej dronem do **oken, zahrad a dvorů** – to je zásah do soukromí, i když nic nenahráváš.',
              'Nesleduj a neobtěžuj lidi – může jít i o **přestupek nebo trestný čin** (např. nebezpečné pronásledování).',
              'Přelet nad soukromým pozemkem není automaticky zakázaný, ale **vznášení se nad ním a natáčení** obyvatel ano.',
            ],
          },
        ],
      },
      {
        id: 'soukromi-praxe',
        title: 'Jak létat ohleduplně',
        blocks: [
          {
            type: 'steps',
            items: [
              'Naplánuj trasu tak, aby **nevedla nad cizími pozemky** a lidmi.',
              'Když kameru nepotřebuješ, **natoč ji jinam** nebo nenahrávej.',
              '**Informuj lidi** v okolí, co děláš – a respektuj, když nesouhlasí.',
              'Před zveřejněním **rozmaž obličeje a SPZ**.',
              'Záznamy ukládej bezpečně a nepotřebné **maž**.',
            ],
          },
          {
            type: 'key',
            items: [
              'Identifikovatelný člověk na záběru = osobní údaj.',
              'Zveřejnění ≠ osobní použití → platí GDPR.',
              'Nenahlížet do oken a zahrad.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'pojisteni',
    title: 'Pojištění',
    syllabus: 'Pojištění',
    short:
      'Odpovědnost za škodu, kdy je pojištění povinné a na co se dívat ve smlouvě.',
    icon: 'file-check',
    color: '#0891b2',
    sections: [
      {
        id: 'pojisteni-odpovednost',
        title: 'Odpovědnost za škodu',
        blocks: [
          {
            type: 'p',
            text: 'Za škodu, kterou dron způsobí, **odpovídá provozovatel** – bez ohledu na to, jestli ji zavinil (jde o tzv. objektivní odpovědnost). Škoda na zdraví nebo cizím majetku (auto, střecha, okno) může jít do **statisíců až milionů korun**.',
          },
          {
            type: 'p',
            text: '**Pojištění odpovědnosti** kryje škody, které způsobíš **jiným** (třetím osobám). Neplatí za poškození tvého vlastního dronu – na to je **havarijní pojištění** dronu.',
          },
          {
            type: 'table',
            head: ['Typ pojištění', 'Co kryje'],
            rows: [
              [
                '**Odpovědnost (vůči třetím osobám)**',
                'Škody na zdraví a majetku druhých.',
              ],
              [
                '**Havarijní pojištění**',
                'Poškození, ztrátu nebo krádež vlastního dronu.',
              ],
            ],
          },
        ],
      },
      {
        id: 'pojisteni-povinnost',
        title: 'Kdy je pojištění povinné',
        blocks: [
          {
            type: 'p',
            text: 'Evropská pravidla nechávají povinné pojištění malých dronů na **jednotlivých státech**. V Česku ho od **1. 1. 2023** upravuje **zákon č. 49/1997 Sb., o civilním letectví** (§ 54d).',
          },
          {
            type: 'table',
            head: ['Provoz', 'Pojištění odpovědnosti'],
            rows: [
              ['**A1** (i tvůj dron do 250 g)', '**není povinné**'],
              ['**A2**', 'povinné, limit alespoň **1 000 000 Kč** na událost'],
              [
                '**A3** s dronem **nad 4 kg**',
                'povinné, limit alespoň **1 000 000 Kč** na událost',
              ],
              [
                '**Specifická kategorie**',
                'povinné, limit podle hmotnosti dronu (od 2 mil. Kč)',
              ],
            ],
          },
          {
            type: 'p',
            text: 'I když pro tvůj dron pojištění povinné není, **je silně doporučené** – škodu bys jinak platil ze svého.',
          },
          {
            type: 'warn',
            text: 'Pozor na starší materiály: dřívější česká úprava vyžadovala pojištění téměř vždy. To od roku 2023 neplatí.',
          },
          {
            type: 'tip',
            text: 'Pokud je pojištění pro tvůj provoz povinné, uvádíš údaje o něm při **registraci** a musíš je udržovat aktuální.',
          },
        ],
      },
      {
        id: 'pojisteni-smlouva',
        title: 'Na co si dát pozor ve smlouvě',
        blocks: [
          {
            type: 'list',
            items: [
              'Běžné **pojištění odpovědnosti v občanském životě** (např. k pojištění domácnosti) drony často **vylučuje** – přečti si podmínky nebo se zeptej pojišťovny.',
              '**Limit plnění** – do jaké výše pojišťovna platí.',
              '**Spoluúčast** – kolik zaplatíš sám.',
              '**Územní platnost** – jen Česko, nebo celá EU?',
              '**Účel** – rekreační i komerční létání? Komerční často vyžaduje speciální pojištění.',
              '**Podmínky** – pojišťovna může odmítnout plnit, pokud jsi porušil pravidla (let v zakázané zóně, bez registrace, mimo dohled).',
            ],
          },
          {
            type: 'warn',
            text: 'Nedodržení pravidel může znamenat, že pojišťovna škodu **neproplatí** nebo po tobě bude chtít peníze zpět.',
          },
        ],
      },
    ],
  },
  {
    id: 'ochrana',
    title: 'Ochrana před zneužitím',
    syllabus: 'Ochrana před protiprávními činy (security)',
    short: 'Rozdíl safety × security, zabezpečení dronu a dat, citlivá místa.',
    icon: 'lock',
    color: '#475569',
    sections: [
      {
        id: 'ochrana-zakladni',
        title: 'Safety × security',
        blocks: [
          {
            type: 'table',
            head: ['', 'Význam'],
            rows: [
              [
                '**Safety** (bezpečnost)',
                'Předcházení **nehodám** – chybám, poruchám, nepozornosti.',
              ],
              [
                '**Security** (ochrana)',
                'Předcházení **úmyslnému zneužití** – krádeži, hackerskému útoku, použití dronu k trestné činnosti.',
              ],
            ],
          },
          {
            type: 'p',
            text: 'Drony mohou být zneužity k pašování (např. do věznic), špehování, narušení provozu letiště nebo k útokům. Proto se registrují a mají **dálkovou identifikaci (Remote ID)**.',
          },
        ],
      },
      {
        id: 'ochrana-dron',
        title: 'Zabezpečení dronu a dat',
        blocks: [
          {
            type: 'list',
            items: [
              'Dron a ovladač **nenechávej bez dozoru** a skladuj je zabezpečené.',
              'Chraň **účet v aplikaci** silným heslem a dvoufaktorovým ověřením.',
              'Firmware a aplikace stahuj **jen z oficiálních zdrojů**. Upravený firmware může vypnout bezpečnostní funkce.',
              'Neodemykej geo-zóny ani limity výšky neoficiálními úpravami.',
              'Chraň **záznamy a letové logy** – obsahují polohy a osobní údaje.',
              'Při **krádeži** dronu informuj policii.',
            ],
          },
          {
            type: 'tip',
            text: 'Útočník může zkusit **rušit (jamming)** nebo **podvrhnout (spoofing)** signál GNSS či řídicí spojení. Pokud se dron chová podivně, přeruš let.',
          },
        ],
      },
      {
        id: 'ochrana-podezrele',
        title: 'Citlivá místa a podezřelé situace',
        blocks: [
          {
            type: 'list',
            items: [
              'Nelétej u **kritické infrastruktury** – elektrárny, rozvodny, vodárny, letiště, vojenské objekty, věznice – pokud to zóna výslovně nepovoluje.',
              'Nepřepravuj **nebezpečné zboží** ani nic neshazuj – v otevřené kategorii je to zakázané.',
              'Pokud uvidíš dron, který se chová podezřele (u letiště, věznice, nad davem), oznam to **policii (158)** nebo na **112**.',
              'Na žádost policie nebo ÚCL **přeruš let** a prokaž se totožností a dokladem o způsobilosti. Policie může v určitém prostoru lety dronů i **okamžitě omezit**.',
            ],
          },
          {
            type: 'tip',
            text: 'Ani u zjevně nebezpečného dronu **nezasahuj sám** (sestřelení, rušička) – je to nebezpečné a nezákonné. Volej policii.',
          },
        ],
      },
    ],
  },
];

export const SECTION_COUNT = TOPICS.reduce((n, t) => n + t.sections.length, 0);

export const topicById = (id: string) => TOPICS.find((t) => t.id === id);
