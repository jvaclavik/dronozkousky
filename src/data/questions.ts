import type { Question } from './types';

/**
 * Banka otázek. V poli `a` je vždy PRVNÍ odpověď správná –
 * aplikace pořadí při zobrazení náhodně míchá.
 * Stejně jako v ostrém testu ÚCL má každá otázka 4 možnosti.
 */
export const QUESTIONS: Question[] = [
  // ───────────── Pravidla a kategorie ─────────────
  {
    id: 'p01',
    topic: 'predpisy',
    q: 'Které nařízení EU stanoví pravidla pro PROVOZ dronů (kategorie, povinnosti pilota a provozovatele)?',
    a: [
      'Nařízení (EU) 2019/947',
      'Nařízení (EU) 2019/945',
      'Nařízení (EU) 2016/679',
      'Nařízení (EU) 376/2014',
    ],
    explain:
      '2019/947 = provozní pravidla. 2019/945 řeší technické požadavky a třídy, 2016/679 je GDPR a 376/2014 hlášení událostí.',
  },
  {
    id: 'p02',
    topic: 'predpisy',
    q: 'Které nařízení EU stanoví technické požadavky na drony a definuje třídy C0–C6?',
    a: [
      'Nařízení (EU) 2019/945',
      'Nařízení (EU) 2019/947',
      'Nařízení (ES) 785/2004',
      'Nařízení (EU) 2016/679',
    ],
    explain:
      'Nařízení 2019/945 určuje, jak musí být drony jednotlivých tříd vyrobeny a označeny.',
  },
  {
    id: 'p03',
    topic: 'predpisy',
    q: 'Který úřad v Česku registruje provozovatele dronů a zajišťuje online výcvik a testy pilotů?',
    a: [
      'Úřad pro civilní letectví (ÚCL)',
      'Řízení letového provozu ČR (ŘLP)',
      'Úřad pro ochranu osobních údajů (ÚOOÚ)',
      'Ministerstvo vnitra',
    ],
    explain:
      'ÚCL je příslušným úřadem pro drony (portál dron.caa.gov.cz). ŘLP technicky provozuje mapu DroneMap a koordinuje lety u řízených letišť.',
  },
  {
    id: 'p04',
    topic: 'predpisy',
    q: 'Podle čeho se provoz dronu zařazuje do otevřené, specifické nebo certifikované kategorie?',
    a: [
      'Podle míry rizika provozu',
      'Podle toho, zda létám rekreačně, nebo komerčně',
      'Podle ceny dronu',
      'Podle věku pilota',
    ],
    explain:
      'Evropská pravidla jsou založena na riziku. Rekreační i komerční let s malým dronem může patřit do otevřené kategorie.',
  },
  {
    id: 'p05',
    topic: 'predpisy',
    q: 'Jaká je nejvyšší povolená maximální vzletová hmotnost (MTOM) dronu v otevřené kategorii?',
    a: ['Méně než 25 kg', 'Méně než 4 kg', 'Méně než 900 g', 'Méně než 250 g'],
    explain:
      'Otevřená kategorie je pro drony s MTOM pod 25 kg. 250 g, 900 g a 4 kg jsou limity jednotlivých tříd (C0, C1, C2).',
  },
  {
    id: 'p06',
    topic: 'predpisy',
    q: 'Která z následujících podmínek platí pro let v otevřené kategorii?',
    a: [
      'Dron musí být v přímé viditelnosti pilota (VLOS), s výjimkou režimu follow-me',
      'Let je povolen jen ve dne',
      'Každý let musí předem schválit ÚCL',
      'Maximální výška je 150 m nad místem vzletu',
    ],
    explain:
      'VLOS je základní podmínkou otevřené kategorie. Noční let povolen je, povolení předem se nevyžaduje a výškový limit je 120 m.',
  },
  {
    id: 'p07',
    topic: 'predpisy',
    q: 'Smíš v otevřené kategorii z dronu shazovat předměty (např. bonbony nad zahradní párty)?',
    a: [
      'Ne, shazování jakéhokoli materiálu je v otevřené kategorii zakázáno',
      'Ano, pokud pod dronem nejsou lidé',
      'Ano, s dronem třídy C0',
      'Ano, pokud předmět váží méně než 100 g',
    ],
    explain:
      'Shazování materiálu je v otevřené kategorii zakázané vždy. Vyžadovalo by to specifickou kategorii.',
  },
  {
    id: 'p08',
    topic: 'predpisy',
    q: 'Smí dron v otevřené kategorii přepravovat nebezpečné zboží?',
    a: [
      'Ne, nikdy',
      'Ano, do hmotnosti 500 g',
      'Ano, ale jen v podkategorii A3',
      'Ano, pokud je zboží řádně zabalené',
    ],
    explain:
      'Přeprava nebezpečného zboží je v otevřené kategorii zakázána – patří do certifikované (případně specifické) kategorie.',
  },
  {
    id: 'p09',
    topic: 'predpisy',
    q: 'Ve které podkategorii otevřené kategorie se létá s dronem třídy C0?',
    a: [
      'A1 (a samozřejmě i v podmínkách A3)',
      'Pouze A2',
      'Pouze ve specifické kategorii',
      'Pouze A3',
    ],
    explain:
      'C0 a C1 jsou určeny pro A1 – let nad lidmi. Kde smíš létat v A1, tam smíš i v podmínkách A3 (daleko od lidí).',
  },
  {
    id: 'p10',
    topic: 'predpisy',
    q: 'Létáš s dronem C0 v podkategorii A1. Co platí pro přelet nezúčastněných osob?',
    a: [
      'Přelet je dovolen, ale měl bys ho omezit na minimum; nad shromážděním osob létat nesmíš',
      'Přelet nezúčastněných osob je zakázán, musíš od nich držet 30 m',
      'Musíš od nich držet vodorovně alespoň 150 m',
      'Přelet je bez omezení, včetně shromáždění osob',
    ],
    explain:
      'S C0 smíš nezúčastněné osoby přeletět, ale rozumný pilot se tomu vyhýbá. Ve městě (zóna LKR316) musíš navíc očekávat, že nad nikým nepoletíš. Shromáždění osob je tabu v celé otevřené kategorii.',
  },
  {
    id: 'p11',
    topic: 'predpisy',
    q: 'Smí dron třídy C0 létat nad shromážděním osob (např. nad festivalem)?',
    a: [
      'Ne, nad shromážděním osob se v otevřené kategorii nesmí létat nikdy',
      'Ano, pokud letí výš než 30 m',
      'Ano, protože váží méně než 250 g',
      'Ano, pokud má organizátor pojištění',
    ],
    explain:
      'Zákaz letu nad shromážděním osob platí pro všechny drony v otevřené kategorii – bez ohledu na hmotnost.',
  },
  {
    id: 'p12',
    topic: 'predpisy',
    q: 'Jakou nejmenší vodorovnou vzdálenost musíš v podkategorii A3 dodržet od obytných, obchodních, průmyslových a rekreačních oblastí?',
    a: ['150 m', '50 m', '30 m', '500 m'],
    explain:
      'A3 = daleko od lidí: 150 m od zástavby a rekreačních oblastí a žádné nezúčastněné osoby v prostoru letu.',
  },
  {
    id: 'p13',
    topic: 'predpisy',
    q: 'Jakou vodorovnou vzdálenost od nezúčastněných osob musí dodržet dron třídy C2 v podkategorii A2 (bez režimu nízké rychlosti)?',
    a: ['30 m', '5 m', '150 m', '1 m'],
    explain:
      'V A2 platí 30 m, při zapnutém režimu nízké rychlosti lze jít až na 5 m. 150 m se týká zástavby v A3.',
  },
  {
    id: 'p14',
    topic: 'predpisy',
    q: 'Kdo nebo co se v otevřené kategorii registruje?',
    a: [
      'Provozovatel (osoba) – jedno číslo pro všechny jeho drony',
      'Každý dron zvlášť',
      'Pouze piloti s certifikátem A2',
      'Pouze drony těžší než 900 g',
    ],
    explain:
      'V otevřené kategorii se registruje provozovatel, nikoli jednotlivé drony. Jeho číslo se pak dává na každý dron.',
  },
  {
    id: 'p15',
    topic: 'predpisy',
    q: 'Musí se zaregistrovat provozovatel dronu lehčího než 250 g, který má kameru?',
    a: [
      'Ano, protože kamera může zachytit osobní údaje (výjimkou jsou jen hračky)',
      'Ne, drony pod 250 g se nikdy neregistrují',
      'Jen pokud létá komerčně',
      'Jen pokud létá v noci',
    ],
    explain:
      'Registrace je povinná pro drony od 250 g a také pro lehčí drony se senzorem schopným zachytit osobní údaje (kamera), pokud nejde o hračku.',
  },
  {
    id: 'p16',
    topic: 'predpisy',
    q: 'Kde musí být umístěno registrační číslo provozovatele?',
    a: [
      'Na každém dronu, čitelně pouhým okem, když dron stojí na zemi',
      'Jen v aplikaci v telefonu',
      'Na obalu nebo pouzdře dronu',
      'Stačí ho mít v peněžence',
    ],
    explain:
      'Číslo musí být na dronu (štítek, popisek, i QR kód). U velmi malého dronu stačí v přístupném prostoru pro baterii.',
  },
  {
    id: 'p17',
    topic: 'predpisy',
    q: 'Patří na štítek na dronu i 3 neveřejné (tajné) znaky registračního čísla?',
    a: [
      'Ne – tajné znaky se na dron nedávají, zadávají se jen do systému Remote ID',
      'Ano, číslo musí být na dronu celé',
      'Tajné znaky se dávají na ovladač',
      'Ano, ale jen u dronů těžších než 250 g',
    ],
    explain:
      'Na dronu je jen veřejná část čísla (CZE + 13 znaků). Tajné znaky slouží ke kontrole při nahrání do dálkové identifikace.',
  },
  {
    id: 'p18',
    topic: 'predpisy',
    q: 'V kterém státě se jako fyzická osoba registruješ jako provozovatel?',
    a: [
      'Ve státě, kde máš hlavní (trvalé) bydliště – a jen v jednom státě',
      'V každém státě EU, kde chceš létat',
      'Ve státě, kde jsi dron koupil',
      'Vždy centrálně u EASA',
    ],
    explain:
      'Registruješ se jen jednou, ve státě svého bydliště. Registrace pak platí v celé EU.',
  },
  {
    id: 'p19',
    topic: 'predpisy',
    q: 'Jedeš na dovolenou do Chorvatska. Platí tam tvoje česká registrace provozovatele a doklad A1/A3?',
    a: [
      'Ano, registrace i doklad se uznávají v celé EU',
      'Ne, musíš se zaregistrovat i v Chorvatsku',
      'Registrace ano, ale test musíš složit znovu',
      'Ne, platí jen v Česku a na Slovensku',
    ],
    explain:
      'Pravidla jsou jednotná, takže vše platí v celé EU. Musíš ale zjistit místní zeměpisné zóny.',
  },
  {
    id: 'p20',
    topic: 'predpisy',
    q: 'Co evropská pravidla vyžadují od pilota dronu třídy C0 létajícího v podkategorii A1?',
    a: [
      'Seznámit se s návodem výrobce',
      'Složit online test A1/A3',
      'Mít certifikát A2',
      'Složit praktickou zkoušku u ÚCL',
    ],
    explain:
      'Pro C0 stačí podle nařízení znát návod. Online test je ale doporučený a pravidla musíš znát i bez něj.',
  },
  {
    id: 'p21',
    topic: 'predpisy',
    q: 'Kolik otázek má online test A1/A3 a kolik procent je potřeba k úspěchu?',
    a: [
      '40 otázek, alespoň 75 %',
      '30 otázek, alespoň 60 %',
      '20 otázek, alespoň 80 %',
      '50 otázek, alespoň 70 %',
    ],
    explain:
      'Test má 40 otázek se 4 možnostmi a k úspěchu musíš mít aspoň 75 % (30 správných).',
  },
  {
    id: 'p22',
    topic: 'predpisy',
    q: 'Jak dlouho platí doklad o absolvování online výcviku a testu A1/A3?',
    a: ['5 let', '2 roky', 'Doživotně', '1 rok'],
    explain: 'Doklad A1/A3 i osvědčení A2 platí 5 let.',
  },
  {
    id: 'p23',
    topic: 'predpisy',
    q: 'Jaký je v Česku obecný minimální věk dálkově řídícího pilota v otevřené kategorii?',
    a: ['16 let', '18 let', '14 let', '12 let'],
    explain:
      'Obecně platí 16 let a Česko věk nesnížilo. Bez věkové hranice lze létat s dronem C0, který je hračkou, se soukromě postaveným dronem pod 250 g nebo pod přímým dohledem pilota, který podmínky splňuje.',
  },
  {
    id: 'p24',
    topic: 'predpisy',
    q: 'Ve kterém případě není podle nařízení stanoven minimální věk pilota?',
    a: [
      'Při letu s dronem C0, který je hračkou podle směrnice o bezpečnosti hraček',
      'Při letu s dronem C1 v podkategorii A1',
      'Při letu s dronem C2 v podkategorii A3',
      'Minimální věk platí vždy bez výjimek',
    ],
    explain:
      'Výjimky: C0 hračka, soukromě postavený dron pod 250 g, nebo let pod přímým dohledem pilota, který podmínky splňuje.',
  },
  {
    id: 'p25',
    topic: 'predpisy',
    q: 'Musíš mít během letu u sebe doklad o své způsobilosti (např. doklad A1/A3)?',
    a: [
      'Ano, a na požádání ho předložit kontrolním orgánům',
      'Ne, stačí registrační číslo na dronu',
      'Jen při letu v zahraničí',
      'Ne, ÚCL si ho dohledá sám',
    ],
    explain:
      'Pilot musí mít doklad o způsobilosti u sebe (stačí i v telefonu) a předložit ho při kontrole.',
  },
  {
    id: 'p26',
    topic: 'predpisy',
    q: 'Máš starší dron bez označení třídy (uvedený na trh před 1. 1. 2024) o hmotnosti 240 g. Kde s ním smíš létat?',
    a: [
      'V podkategorii A1 (a samozřejmě i v podmínkách A3)',
      'Jen ve specifické kategorii',
      'Nikde, takové drony jsou od roku 2024 zakázány',
      'Jen v podkategorii A2',
    ],
    explain:
      'Starší drony pod 250 g smí létat v A1, těžší starší drony (do 25 kg) jen v A3.',
  },
  {
    id: 'p27',
    topic: 'predpisy',
    q: 'Kterou událost musí provozovatel dronu povinně nahlásit?',
    a: [
      'Událost, při které byl někdo vážně zraněn nebo zemřel, nebo do níž bylo zapojeno pilotované letadlo',
      'Výměnu vrtule po běžném opotřebení',
      'Přistání s baterií pod 20 %',
      'Krátkou ztrátu obrazu z kamery bez dalších následků',
    ],
    explain:
      'Podle nařízení 376/2014 se v otevřené kategorii hlásí hlavně vážná zranění, úmrtí a události s pilotovaným letadlem.',
  },
  {
    id: 'p28',
    topic: 'predpisy',
    q: 'Kdo je provozovatel UAS?',
    a: [
      'Osoba, která dron provozuje nebo hodlá provozovat a odpovídá za něj',
      'Výrobce dronu',
      'Obchod, kde byl dron koupen',
      'Vždy jen osoba, která právě drží ovladač',
    ],
    explain:
      'Provozovatel odpovídá za provoz (registrace, pojištění, výběr pilota). Pilot je ten, kdo dron řídí – často jde o stejnou osobu.',
  },
  {
    id: 'p29',
    topic: 'predpisy',
    q: 'O čem musí pilot před letem získat aktuální informace?',
    a: [
      'O zeměpisných zónách UAS a omezeních v místě letu',
      'O aktuálních cenách náhradních dílů',
      'O počtu registrovaných dronů v ČR',
      'O tom, kdo všechno v okolí vlastní dron',
    ],
    explain:
      'Pilot musí před každým letem znát platné zóny a omezení v místě letu (DroneMap, NOTAM).',
  },
  {
    id: 'p30',
    topic: 'predpisy',
    q: 'Změnila se ti adresa nebo pojistka. Co uděláš s registrací provozovatele?',
    a: [
      'Do 15 dnů aktualizuji údaje v registraci',
      'Nic, registrace se nemění',
      'Musím si udělat novou registraci a znovu složit test',
      'Změnu nahlásím až při prodloužení za 5 let',
    ],
    explain:
      'Zákon o civilním letectví ukládá změny registračních údajů oznámit do 15 dnů.',
  },
  {
    id: 'p31',
    topic: 'predpisy',
    q: 'Kolik času máš na vyplnění online testu A1/A3 u ÚCL?',
    a: ['60 minut', '30 minut', '120 minut', 'Čas není omezen'],
    explain:
      'Na 40 otázek máš 60 minut. Po uplynutí času se test odešle automaticky.',
  },
  {
    id: 'p32',
    topic: 'predpisy',
    q: 'Kolik stojí registrace provozovatele a online test A1/A3 u ÚCL?',
    a: [
      'Nic, obojí je zdarma',
      '500 Kč za registraci',
      '1 000 Kč za test',
      '200 Kč ročně',
    ],
    explain:
      'Registrace provozovatele, registrace pilota i online výcvik s testem jsou na portálu ÚCL zdarma.',
  },
  {
    id: 'p33',
    topic: 'predpisy',
    q: 'Jak a kdy nejdříve prodloužíš platnost dokladu A1/A3?',
    a: [
      'Nejdříve 180 dní před koncem platnosti, udržovacím výcvikem zakončeným testem v profilu pilota',
      'Kdykoli, zaplacením poplatku',
      'Automaticky, pokud jsem za 5 let neměl nehodu',
      'Nelze ho prodloužit, musím vždy začít úplně od začátku',
    ],
    explain:
      'Prodloužení se zpřístupní 180 dní před koncem platnosti. Když doklad už propadl, postupuješ jako při prvním získání.',
  },
  {
    id: 'p34',
    topic: 'predpisy',
    q: 'Komu se v Česku hlásí letecké nehody a další události, do kterých byl zapojen dron?',
    a: [
      'Ústavu pro odborné zjišťování příčin leteckých nehod (ÚZPLN)',
      'Úřadu pro ochranu osobních údajů',
      'Českému telekomunikačnímu úřadu',
      'Výrobci dronu',
    ],
    explain:
      'ÚZPLN má online formulář (reporting.uzpln.cz) a u nehod a vážných incidentů pohotovostní telefon. Při zranění vždy nejdřív 112.',
  },
  {
    id: 'p35',
    topic: 'predpisy',
    q: 'Co smí policie nebo ÚCL při kontrole pilota dronu?',
    a: [
      'Požadovat prokázání totožnosti a dokladů, provést kontrolu na alkohol a návykové látky a nařídit přerušení letu',
      'Nic, pilot dronu nepodléhá kontrolám',
      'Jen zkontrolovat registrační číslo na dronu',
      'Pouze vyfotit dron, ale ne pilota',
    ],
    explain:
      'Tyto pravomoci dává policii a ÚCL zákon o civilním letectví (§ 54m).',
  },

  // ───────────── Dron a technika ─────────────
  {
    id: 't01',
    topic: 'technika',
    q: 'Co tvoří bezpilotní systém (UAS)?',
    a: [
      'Bezpilotní letadlo, vybavení pro jeho dálkové řízení a datové spojení mezi nimi',
      'Pouze samotný dron',
      'Dron a jeho baterie',
      'Dron a kamera',
    ],
    explain:
      'UAS = letadlo (UA) + ovladač/aplikace + řídicí spojení. Selhání kterékoli části ohrožuje let.',
  },
  {
    id: 't02',
    topic: 'technika',
    q: 'Jaká je maximální vzletová hmotnost dronu třídy C0?',
    a: ['Méně než 250 g', 'Méně než 500 g', 'Méně než 900 g', 'Méně než 4 kg'],
    explain: 'C0 < 250 g, C1 < 900 g, C2 < 4 kg, C3/C4 < 25 kg.',
  },
  {
    id: 't03',
    topic: 'technika',
    q: 'Jakou maximální rychlost smí mít dron třídy C0?',
    a: ['19 m/s', '5 m/s', '30 m/s', '3 m/s'],
    explain:
      'C0 (stejně jako C1) smí letět nejvýše 19 m/s, tj. asi 68 km/h. 3 m/s je režim nízké rychlosti u C2.',
  },
  {
    id: 't04',
    topic: 'technika',
    q: 'K dronu C0 (245 g) přidáš větší baterii a ochranu vrtulí, takže váží 265 g. Co platí?',
    a: [
      'Dron už nesplňuje podmínky třídy C0 – MTOM se počítá včetně příslušenství a nákladu',
      'Pořád je to C0, rozhoduje štítek',
      'Nic se nemění, příslušenství se nezapočítává',
      'Dron se automaticky stane třídou C2',
    ],
    explain:
      'Limit 250 g platí pro celkovou vzletovou hmotnost včetně všeho, co je na dronu.',
  },
  {
    id: 't05',
    topic: 'technika',
    q: 'Jak poznáš, do jaké třídy dron patří?',
    a: [
      'Podle identifikačního štítku třídy (např. C0) na dronu a v návodu',
      'Podle barvy dronu',
      'Podle velikosti vrtulí',
      'Podle ceny',
    ],
    explain:
      'Výrobce označuje dron štítkem třídy a v návodu uvádí, pro jakou podkategorii je určen.',
  },
  {
    id: 't06',
    topic: 'technika',
    q: 'Co v dronu měří barometr?',
    a: [
      'Výšku podle tlaku vzduchu (obvykle vůči místu vzletu)',
      'Polohu dronu na mapě',
      'Směr, kterým dron míří',
      'Rychlost větru',
    ],
    explain: 'Barometr určuje výšku. Polohu dává GNSS, směr kompas.',
  },
  {
    id: 't07',
    topic: 'technika',
    q: 'Která součást dronu určuje, kterým směrem je dron natočen?',
    a: ['Kompas (magnetometr)', 'Barometr', 'Baterie', 'Gimbal'],
    explain: 'Kompas určuje natočení. Je citlivý na kovy a magnetické rušení.',
  },
  {
    id: 't08',
    topic: 'technika',
    q: 'Jak se chová dron v režimu ATTI?',
    a: [
      'Drží výšku a náklon, ale ne polohu – vítr ho unáší',
      'Automaticky přistane',
      'Automaticky se vrátí na domovský bod',
      'Zrychlí na maximální rychlost',
    ],
    explain:
      'Bez GNSS dron nemá referenci polohy a driftuje s větrem. Pilot ho musí aktivně držet.',
  },
  {
    id: 't09',
    topic: 'technika',
    q: 'Kdy dron obvykle přejde do režimu ATTI?',
    a: [
      'Při ztrátě nebo výrazném zhoršení signálu GNSS',
      'Při plně nabité baterii',
      'Při zapnutí režimu follow-me',
      'Vždy po 10 minutách letu',
    ],
    explain: 'Typicky mezi budovami, pod stromy, v interiéru nebo při rušení.',
  },
  {
    id: 't10',
    topic: 'technika',
    q: 'Co je potřeba udělat před vzletem, aby funkce návratu domů (RTH) fungovala správně?',
    a: [
      'Počkat na zaznamenání domovského bodu a nastavit výšku RTH nad okolní překážky',
      'Vypnout GNSS',
      'Před každým letem kalibrovat kompas v budově',
      'Nic, RTH funguje vždy samo',
    ],
    explain:
      'Bez domovského bodu se dron nemá kam vrátit; nízko nastavená výška RTH může vést ke srážce se stromem nebo budovou.',
  },
  {
    id: 't11',
    topic: 'technika',
    q: 'Dron ztratí spojení s ovladačem. Jak se při výchozím nastavení obvykle zachová?',
    a: [
      'Spustí automatický návrat na domovský bod (RTH)',
      'Okamžitě vypne motory a spadne',
      'Poletí dál stejným směrem',
      'Vystoupá do maximální výšky a zůstane tam',
    ],
    explain:
      'Výchozí reakcí na ztrátu signálu (failsafe) bývá RTH. Ověř si nastavení ve své aplikaci.',
  },
  {
    id: 't12',
    topic: 'technika',
    q: 'Na jakou největší vzdálenost se smí dron v režimu follow-me vzdálit od pilota?',
    a: ['50 m', '120 m', '150 m', '500 m'],
    explain: 'Follow-me je výjimkou z VLOS, ale jen do 50 m od pilota.',
  },
  {
    id: 't13',
    topic: 'technika',
    q: 'Jak správně uložit Li-Po baterii, když delší dobu nebudeš létat?',
    a: [
      'Nabitou zhruba na 40–60 % (skladovací napětí), v suchu a při pokojové teplotě',
      'Plně nabitou, aby byla připravená',
      'Úplně vybitou',
      'V mrazáku, aby se nevybíjela',
    ],
    explain:
      'Plné i úplně vybité baterie při skladování degradují. Chytré baterie se často vybijí na skladovací úroveň samy.',
  },
  {
    id: 't14',
    topic: 'technika',
    q: 'Zjistíš, že je baterie nafouklá. Co uděláš?',
    a: [
      'Přestanu ji používat a odevzdám ji k ekologické likvidaci',
      'Propíchnu ji, aby z ní unikl plyn',
      'Použiji ji ještě na krátký let',
      'Nabiju ji na 100 %, tím se srovná',
    ],
    explain:
      'Nafouklá baterie je poškozená a hrozí požár. Nikdy ji nepropichuj ani nenabíjej.',
  },
  {
    id: 't15',
    topic: 'technika',
    q: 'Jak nízká teplota ovlivňuje Li-Po baterii?',
    a: [
      'Snižuje použitelnou kapacitu a může způsobit náhlý pokles napětí',
      'Zvyšuje kapacitu',
      'Nemá žádný vliv',
      'Baterie se rychleji nabíjí',
    ],
    explain:
      'V zimě baterii před letem zahřej, počítej s kratší výdrží a vracej se dřív.',
  },
  {
    id: 't16',
    topic: 'technika',
    q: 'Co může rušit kompas dronu?',
    a: [
      'Kovové konstrukce, železobeton, elektrické vedení a velké kovové předměty',
      'Přímé slunce',
      'Mírný déšť',
      'Vysoká tráva',
    ],
    explain:
      'Rušení kompasu může způsobit, že dron nečekaně uletí do strany nebo začne kroužit.',
  },
  {
    id: 't17',
    topic: 'technika',
    q: 'Kde lze očekávat zhoršený příjem signálu GNSS?',
    a: [
      'Mezi vysokými budovami, v hlubokém údolí nebo pod hustými stromy',
      'Na otevřeném poli',
      'Na vrcholu kopce',
      'Nad loukou za jasného počasí',
    ],
    explain:
      'Překážky zakrývají oblohu a odrážejí signál, což snižuje přesnost i počet satelitů.',
  },
  {
    id: 't18',
    topic: 'technika',
    q: 'Kdy a kde je vhodné kalibrovat kompas?',
    a: [
      'Když to aplikace vyžaduje, a to venku daleko od kovových předmětů',
      'Před každým letem, nejlépe v garáži',
      'V autě, aby byl dron v klidu',
      'Kdekoli – na místě nezáleží',
    ],
    explain:
      'Kalibrace u kovu (auto, mříž, klíče) kompas „naučí" chybné hodnoty.',
  },
  {
    id: 't19',
    topic: 'technika',
    q: 'Kdy je nejlepší aktualizovat firmware dronu?',
    a: [
      'Předem v klidu doma z oficiálního zdroje, a pak udělat krátký zkušební let',
      'Na místě těsně před důležitým letem',
      'Nikdy, aktualizace jen škodí',
      'Z neoficiálních stránek, které odemykají další funkce',
    ],
    explain:
      'Aktualizace může změnit chování dronu nebo selhat – nedělej ji pod časovým tlakem v terénu.',
  },
  {
    id: 't20',
    topic: 'technika',
    q: 'Při předletové kontrole najdeš na vrtuli malou prasklinu. Co uděláš?',
    a: [
      'Vrtuli před letem vyměním',
      'Přelepím ji páskou',
      'Poletím jen nízko',
      'Nic, malá prasklina nevadí',
    ],
    explain: 'Poškozená vrtule se může za letu rozpadnout a dron spadne.',
  },
  {
    id: 't21',
    topic: 'technika',
    q: 'Dron letí přímo směrem k tobě (je k tobě otočen čelem). Co platí pro řízení doleva a doprava?',
    a: [
      'Je obrácené vůči tvému pohledu',
      'Je stejné jako při letu od tebe',
      'Dron nelze v tomto směru řídit',
      'Dron automaticky přepne ovládání',
    ],
    explain:
      'Páky řídí dron z jeho pohledu. Když je k tobě čelem, „doleva" pro dron je pro tebe doprava.',
  },
  {
    id: 't22',
    topic: 'technika',
    q: 'Výška zobrazená v aplikaci dronu je obvykle:',
    a: [
      'Výška nad místem vzletu',
      'Nadmořská výška',
      'Vždy přesná výška nad terénem pod dronem',
      'Vzdálenost dronu od pilota',
    ],
    explain:
      'Barometrická výška se počítá od místa vzletu. Při letu nad svahem nebo údolím se liší od výšky nad terénem.',
  },

  // ───────────── Vzdušný prostor a zóny ─────────────
  {
    id: 'z01',
    topic: 'prostor',
    q: 'Jaká je maximální výška letu v otevřené kategorii?',
    a: [
      '120 m od nejbližšího bodu zemského povrchu',
      '120 m nad mořem',
      '150 m nad místem vzletu',
      '300 m nad terénem',
    ],
    explain:
      'Rozhoduje vzdálenost od nejbližšího bodu zemského povrchu – ne výška nad místem vzletu.',
  },
  {
    id: 'z02',
    topic: 'prostor',
    q: 'Vzlétneš z vrcholu kopce a letíš nad hluboké údolí. Displej ukazuje výšku 100 m. Co platí?',
    a: [
      'Skutečná výška nad terénem může být přes 120 m – můžeš porušovat limit',
      'Je to v pořádku, rozhoduje výška nad místem vzletu',
      'Je to v pořádku, displej ukazuje vždy výšku nad terénem',
      'Nad údolím výškový limit neplatí',
    ],
    explain:
      'Displej ukazuje výšku vůči místu vzletu. Nad údolím je terén níž, takže jsi nad ním výš.',
  },
  {
    id: 'z03',
    topic: 'prostor',
    q: 'Kdy smíš v otevřené kategorii letět výš než 120 m nad zemí?',
    a: [
      'Do 50 m vodorovně od umělé překážky vyšší než 105 m, a to až 15 m nad ni, pokud o to požádá její vlastník',
      'Kdykoli, když v okolí nejsou letadla',
      'Pokud má dron třídu C0',
      'Nikdy, žádná výjimka neexistuje',
    ],
    explain:
      'Výjimka slouží např. pro inspekce vysokých staveb – jen na žádost osoby odpovědné za překážku.',
  },
  {
    id: 'z04',
    topic: 'prostor',
    q: 'Kdo má přednost – dron, nebo pilotované letadlo?',
    a: [
      'Pilotované letadlo, vždy',
      'Dron, protože je menší a obratnější',
      'Ten, kdo byl na místě dřív',
      'Ten, kdo letí níž',
    ],
    explain:
      'Pilot dronu musí vždy uhnout a v případě potřeby přistát. Pilot letadla dron prakticky nevidí.',
  },
  {
    id: 'z05',
    topic: 'prostor',
    q: 'Během letu slyšíš blížící se vrtulník. Co uděláš?',
    a: [
      'Klesnu do bezpečné nízké výšky, uhnu z jeho dráhy a případně přistanu',
      'Vystoupám výš, abych mu uletěl',
      'Zůstanu viset na místě',
      'Poletím k němu, abych ho natočil',
    ],
    explain:
      'Vrtulníky (záchranné, policejní) létají nízko a mohou přistát kdekoli. Uvolni prostor.',
  },
  {
    id: 'z06',
    topic: 'prostor',
    q: 'Proč je v otevřené kategorii stanoven výškový limit 120 m?',
    a: [
      'Aby se oddělil provoz dronů od pilotovaných letadel, která obvykle létají výš',
      'Kvůli dosahu signálu ovladače',
      'Kvůli výdrži baterie',
      'Kvůli lepší kvalitě záběrů',
    ],
    explain:
      'Mimo vzlety a přistání létají letadla obvykle nad 150 m (500 ft) – 120 m nechává rezervu.',
  },
  {
    id: 'z07',
    topic: 'prostor',
    q: 'Co je zeměpisná zóna UAS?',
    a: [
      'Státem vymezená část prostoru, kde je létání s drony omezeno, zakázáno nebo naopak usnadněno',
      'Oblast s dobrým signálem GNSS',
      'Prostor, kde platí jiná předpověď počasí',
      'Libovolné místo vyznačené v aplikaci výrobce',
    ],
    explain:
      'Zóny vymezují státy podle čl. 15 nařízení 2019/947 a zveřejňují je v digitální podobě.',
  },
  {
    id: 'z08',
    topic: 'prostor',
    q: 'Kde v Česku najdeš oficiální mapu zeměpisných zón pro drony?',
    a: [
      'V mapě DroneMap (dronemap.gov.cz)',
      'V Google Mapách',
      'Jen v aplikaci výrobce dronu',
      'Na úřední desce obce',
    ],
    explain:
      'DroneMap od 1. 9. 2025 nahradila dřívější Dronview. Ukazuje zóny, výškové limity u letišť, NOTAM a slouží i k vyznačení letu.',
  },
  {
    id: 'z09',
    topic: 'prostor',
    q: 'Jak často bys měl kontrolovat zeměpisné zóny v místě, kde létáš?',
    a: [
      'Před každým letem – zóny se mohou dočasně měnit',
      'Jednou za rok',
      'Jen při prvním letu na novém místě',
      'Jen pokud létám v noci',
    ],
    explain:
      'Dočasná omezení (návštěvy státníků, letecké dny, zásahy) mohou vzniknout i ze dne na den.',
  },
  {
    id: 'z10',
    topic: 'prostor',
    q: 'Co v Česku označuje zkratka LKP?',
    a: [
      'Zakázaný prostor (Prohibited)',
      'Omezený prostor (Restricted)',
      'Nebezpečný prostor (Danger)',
      'Letiště',
    ],
    explain:
      'LK = Česko, P = prohibited. Do zakázaných prostorů se bez výjimky ÚCL létat nesmí.',
  },
  {
    id: 'z11',
    topic: 'prostor',
    q: 'Co v Česku označuje zkratka LKR?',
    a: [
      'Omezený prostor – let je možný jen za stanovených podmínek',
      'Zakázaný prostor',
      'Rekreační oblast',
      'Řízený okrsek letiště',
    ],
    explain: 'R = restricted. Podmínky letu stanoví opatření ÚCL k dané zóně.',
  },
  {
    id: 'z12',
    topic: 'prostor',
    q: 'Co v Česku označuje zkratka LKD?',
    a: [
      'Nebezpečný prostor (Danger)',
      'Prostor pro drony (Drone)',
      'Zakázaný prostor',
      'Dočasně vyhrazený prostor',
    ],
    explain:
      'V nebezpečném prostoru může probíhat nebezpečná činnost, například vojenské střelby.',
  },
  {
    id: 'z13',
    topic: 'prostor',
    q: 'Co je CTR?',
    a: [
      'Řízený okrsek kolem letiště',
      'Centrum pro registraci dronů',
      'Druh senzoru v dronu',
      'Zakázaný prostor nad městem',
    ],
    explain:
      'V CTR probíhají vzlety a přistání letadel. Pro drony tu platí zóna LKR314 s výškovou mřížkou v DroneMap.',
  },
  {
    id: 'z14',
    topic: 'prostor',
    q: 'Co je NOTAM?',
    a: [
      'Zpráva o dočasných změnách a omezeních v letovém provozu',
      'Typ dronu bez kamery',
      'Doklad o absolvování testu',
      'Meteorologická předpověď pro drony',
    ],
    explain:
      'NOTAM (Notice to Airmen) informuje např. o dočasně vyhlášených zónách. DroneMap je zobrazuje v mapě.',
  },
  {
    id: 'z15',
    topic: 'prostor',
    q: 'Aplikace výrobce dronu ukazuje místo jako volné, ale oficiální mapa DroneMap hlásí zákaz letu. Co platí?',
    a: [
      'Řídím se oficiální mapou – za dodržení zón odpovídá pilot',
      'Platí aplikace výrobce, protože je v dronu',
      'Můžu letět, pokud dron dovolí vzlet',
      'Můžu letět, pokud letím níž než 30 m',
    ],
    explain:
      'Geo-awareness výrobce je jen pomůcka a nemusí být aktuální. Odpovědnost nese pilot.',
  },
  {
    id: 'z16',
    topic: 'prostor',
    q: 'Nedaleko hoří stodola a hasiči zasahují. Chceš požár natočit dronem. Co platí?',
    a: [
      'Bez výslovného souhlasu záchranných složek tam létat nesmím',
      'Smím, pokud budu ve výšce nad 100 m',
      'Smím, protože mám dron C0',
      'Smím, pokud nebudu natáčet lidi',
    ],
    explain:
      'V místě zásahu může létat záchranný vrtulník nebo dron hasičů. Tvůj dron by ohrozil zásah.',
  },
  {
    id: 'z17',
    topic: 'prostor',
    q: 'Která pilotovaná letadla mohou běžně létat i níže než 120 m?',
    a: [
      'Vrtulníky, kluzáky, paraglidy, balony a zemědělská letadla',
      'Žádná, letadla musí být vždy nad 150 m',
      'Jen vojenské stíhačky',
      'Jen dopravní letadla',
    ],
    explain:
      'Proto musíš neustále sledovat oblohu i v nízké výšce, zvlášť u letišť a přistávacích ploch.',
  },
  {
    id: 'z18',
    topic: 'prostor',
    q: 'Chceš létat v národním parku. Co platí?',
    a: [
      'Jde o zónu LKR318 a navíc platí ochrana přírody – let může být zakázán nebo vyžadovat souhlas správy',
      'V národních parcích žádná zvláštní pravidla neplatí',
      'Národní parky jsou vždy volné pro drony C0',
      'Stačí létat výš než 100 m',
    ],
    explain:
      'Ochrana přírody (rušení zvěře a ptáků) je samostatná oblast práva. Zjisti si pravidla konkrétního území.',
  },
  {
    id: 'z19',
    topic: 'prostor',
    q: 'Chceš vzlétnout z cizí soukromé zahrady. Co potřebuješ?',
    a: [
      'Souhlas vlastníka pozemku',
      'Povolení ÚCL',
      'Nic, vzlet je povolen odkudkoli',
      'Souhlas policie',
    ],
    explain:
      'Vstup na cizí pozemek a jeho užívání ke vzletu a přistání vyžaduje souhlas vlastníka.',
  },
  {
    id: 'z20',
    topic: 'prostor',
    q: 'DroneMap v okolí řízeného letiště zobrazuje mřížku s čísly. Co znamenají?',
    a: [
      'Maximální výšku letu nad terénem v daném čtverci bez další koordinace',
      'Počet dronů, které tam právě létají',
      'Sílu signálu GNSS',
      'Rychlost větru',
    ],
    explain:
      'Ve vnější části CTR se smí do výšky mřížky létat bez dalších podmínek. Výš jen po koordinaci s řízením letového provozu.',
  },
  {
    id: 'z21',
    topic: 'prostor',
    q: 'Co je „pravidlo 1:1" při plánování letu (např. ve městě)?',
    a: [
      'Oblast provozu musí mít rezervu do všech stran alespoň tak velkou, jak vysoko letím',
      'Na jednoho pilota smí létat jen jeden dron',
      'Na každou minutu letu minuta odpočinku',
      'Dron smí letět stejně daleko, jako je vysoko',
    ],
    explain:
      'Letíš-li ve výšce 20 m, musí oblast provozu sahat alespoň 20 m do všech stran od místa letu.',
  },
  {
    id: 'z22',
    topic: 'prostor',
    q: 'Chceš letět dronem do 250 g s kamerou v obci (hustě osídlená oblast, LKR316). Co musíš splnit?',
    a: [
      'Plánovat podle pravidla 1:1, důvodně očekávat, že nepřeletím nezúčastněné osoby, a let vyznačit v DroneMap',
      'Požádat ÚCL o povolení nejméně 30 dní předem',
      'Nic, drony do 250 g jsou z pravidel pro města vyjmuty',
      'Létat jen v noci, kdy jsou lidé doma',
    ],
    explain:
      'Výjimku mají jen drony, jejichž provozovatel se nemusí registrovat (bez kamery, hračky). Dron s kamerou pravidla HOP plní.',
  },
  {
    id: 'z23',
    topic: 'prostor',
    q: 'Jsou lidé sedící v autě nebo stojící za oknem budovy považováni za nezúčastněné osoby?',
    a: [
      'Ano, i oni jsou nezúčastněné osoby',
      'Ne, jsou chráněni střechou',
      'Jen pokud mají otevřené okno',
      'Jen pokud jsou to děti',
    ],
    explain:
      'Opatření k zóně LKR316 to výslovně uvádí. Při plánování letu ve městě s nimi počítej.',
  },
  {
    id: 'z24',
    topic: 'prostor',
    q: 'Chceš s dronem přeletět železniční trať. Co platí v pásmu do 5 m od koleje (zóna LKR311)?',
    a: [
      'Jen rychlý průlet ve výšce alespoň 30 m, s vyznačením v DroneMap a přehledem o trati 500 m na obě strany bez jedoucího vlaku',
      'Nad tratí smím libovolně viset a natáčet vlaky',
      'Je to zakázáno bez výjimky',
      'Stačí souhlas strojvedoucího',
    ],
    explain:
      'Nad tratí se nesmí zdržovat. Události ovlivňující provoz na dráze se hlásí i Správě železnic.',
  },
  {
    id: 'z25',
    topic: 'prostor',
    q: 'Která česká zóna pro drony pokrývá hustě osídlené oblasti (města a obce)?',
    a: ['LKR316 – HOP', 'LKR311', 'LKR318', 'LKP301'],
    explain:
      'LKR311 = železnice, LKR318 = národní parky a chráněná území, LKP = zakázané prostory.',
  },
  {
    id: 'z26',
    topic: 'prostor',
    q: 'Letíš ve vnější části CTR. Ve čtverci mřížky je hodnota 30 m a ty chceš letět ve 50 m. Co platí?',
    a: [
      'Nad hodnotu mřížky smím jen po koordinaci s letovými službami a s vyznačením letu v DroneMap',
      'Smím, pokud letím maximálně 5 minut',
      'Smím, protože mám dron C0',
      'Smím, pokud nevidím žádné letadlo',
    ],
    explain:
      'Mřížka chrání příletové a odletové trasy letadel. Překročit ji bez koordinace je nebezpečné.',
  },
  {
    id: 'z27',
    topic: 'prostor',
    q: 'Jak se jmenuje oficiální česká mapa pro drony, která od září 2025 nahradila aplikaci Dronview?',
    a: ['DroneMap', 'Mapy.cz Letectví', 'SkyCheck', 'AirMap Europe'],
    explain: 'DroneMap (dronemap.gov.cz) provozuje ÚCL ve spolupráci s ŘLP ČR.',
  },

  // ───────────── Letecká bezpečnost ─────────────
  {
    id: 'b01',
    topic: 'bezpecnost',
    q: 'Jaká jsou dvě hlavní rizika provozu dronu?',
    a: [
      'Srážka s pilotovaným letadlem (ve vzduchu) a zranění osob nebo škoda na majetku (na zemi)',
      'Ztráta záběrů a vybitá baterie',
      'Pokuta a ztráta dronu',
      'Přehřátí motorů a ztráta signálu Wi-Fi',
    ],
    explain:
      'Všechna pravidla se snaží snížit riziko ve vzduchu a riziko na zemi.',
  },
  {
    id: 'b02',
    topic: 'bezpecnost',
    q: 'Jak se změní kinetická energie dronu, když zdvojnásobíš jeho rychlost?',
    a: [
      'Zvýší se čtyřikrát',
      'Zvýší se dvakrát',
      'Nezmění se',
      'Sníží se na polovinu',
    ],
    explain:
      'E = ½·m·v². Rychlost je na druhou, proto 2× rychlejší dron má 4× větší energii nárazu.',
  },
  {
    id: 'b03',
    topic: 'bezpecnost',
    q: 'Co znamená let v přímé viditelnosti (VLOS)?',
    a: [
      'Pilot vidí dron vlastníma očima bez pomůcek, rozezná jeho polohu i orientaci a sleduje okolní prostor',
      'Pilot vidí obraz z kamery dronu na displeji',
      'Dron je v dosahu signálu ovladače',
      'Pilot vidí dron dalekohledem',
    ],
    explain:
      'VLOS = přímý vizuální kontakt bez pomůcek. Dioptrické brýle a čočky jsou v pořádku.',
  },
  {
    id: 'b04',
    topic: 'bezpecnost',
    q: 'Smíš k udržení přímé viditelnosti dronu použít dalekohled?',
    a: [
      'Ne, VLOS znamená vidět dron bez optických pomůcek (kromě dioptrických brýlí či čoček)',
      'Ano, dalekohled je povolen',
      'Ano, ale jen v noci',
      'Ano, pokud ho drží pozorovatel',
    ],
    explain:
      'Dalekohled zužuje zorné pole – neviděl bys okolní prostor a blížící se letadla.',
  },
  {
    id: 'b05',
    topic: 'bezpecnost',
    q: 'Smíš v otevřené kategorii létat s FPV brýlemi?',
    a: [
      'Ano, ale jen s pozorovatelem, který stojí vedle mě a dron přímo vidí',
      'Ano, bez dalších podmínek',
      'Ne, FPV brýle jsou zakázány',
      'Ano, ale jen nad 50 m',
    ],
    explain:
      'V brýlích nemáš VLOS – přímý dohled za tebe zajišťuje pozorovatel, který tě okamžitě varuje.',
  },
  {
    id: 'b06',
    topic: 'bezpecnost',
    q: 'Kde musí stát pozorovatel bezpilotního letadla?',
    a: [
      'Vedle pilota, aby spolu mohli přímo komunikovat',
      'Pod dronem',
      'Kdekoli v dosahu vysílačky',
      'Na místě přistání',
    ],
    explain:
      'Pozorovatel musí být u pilota a komunikovat s ním přímo – ne přes vysílačku z jiného místa.',
  },
  {
    id: 'b07',
    topic: 'bezpecnost',
    q: 'Ovladač má dosah 10 km, ale dron přestaneš vidět asi na 400 m. Jak daleko smíš letět?',
    a: [
      'Jen tak daleko, dokud dron spolehlivě vidím',
      'Až 10 km, dokud je signál',
      'Libovolně, pokud mám obraz z kamery',
      'Vždy maximálně 500 m bez ohledu na viditelnost',
    ],
    explain:
      'Limitem je tvůj zrak, ne dosah signálu. Malý dron zmizí z dohledu rychle.',
  },
  {
    id: 'b08',
    topic: 'bezpecnost',
    q: 'Během letu ztratíš dron z dohledu. Co uděláš?',
    a: [
      'Ihned ho přiblížím nebo nechám vrátit, dokud ho znovu neuvidím',
      'Poletím dál podle obrazu z kamery',
      'Vystoupám výš, abych ho lépe viděl',
      'Vypnu motory',
    ],
    explain:
      'Bez VLOS nelétáš v otevřené kategorii. Nejrychlejší je dron přiblížit (případně RTH).',
  },
  {
    id: 'b09',
    topic: 'bezpecnost',
    q: 'Kdo je „zúčastněná osoba"?',
    a: [
      'Osoba, která výslovně souhlasila s účastí na letu, zná rizika a ví, jak se chovat',
      'Každý, kdo se na dron dívá',
      'Kdokoli v okruhu 50 m',
      'Majitel pozemku, nad kterým létám',
    ],
    explain: 'Ostatní lidé jsou nezúčastnění – i když se na dron dívají.',
  },
  {
    id: 'b10',
    topic: 'bezpecnost',
    q: 'Co se rozumí „shromážděním osob"?',
    a: [
      'Dav tak hustý, že by lidé nemohli uniknout před padajícím dronem',
      'Skupina tří a více lidí',
      'Jakýkoli člověk na veřejném prostranství',
      'Pouze oficiálně ohlášené akce',
    ],
    explain:
      'Typicky koncerty, festivaly, zápasy, demonstrace, trhy nebo plná pláž.',
  },
  {
    id: 'b11',
    topic: 'bezpecnost',
    q: 'Která situace je shromážděním osob?',
    a: [
      'Hudební festival s tisíci návštěvníky',
      'Cyklista na lesní cestě',
      'Rodina na pikniku',
      'Dva chodci v parku',
    ],
    explain: 'Nad festivalem nesmíš létat ani s dronem C0.',
  },
  {
    id: 'b12',
    topic: 'bezpecnost',
    q: 'Co musíš u dronu třídy C1 zajistit při letu v noci?',
    a: [
      'Zapnout zelené zábleskové světlo',
      'Vypnout všechna světla, aby neoslňovala',
      'Nic, v noci se v otevřené kategorii létat nesmí',
      'Létat jen nad osvětlenými ulicemi',
    ],
    explain:
      'Drony C1–C3 musí mít zelené zábleskové světlo a v noci ho mít zapnuté. Noční let je povolen, ale vždy ve VLOS.',
  },
  {
    id: 'b13',
    topic: 'bezpecnost',
    q: 'Jaké je hlavní nebezpečí nočního letu?',
    a: [
      'Špatný odhad vzdálenosti a orientace, neviditelné překážky a nefunkční senzory překážek',
      'Vyšší spotřeba baterie kvůli světlu',
      'Silnější signál GNSS',
      'Žádné, v noci je méně lidí',
    ],
    explain: 'Místo pro noční let si projdi za světla a drž dron blíž.',
  },
  {
    id: 'b14',
    topic: 'bezpecnost',
    q: 'Daleko od místa vzletu ti aplikace hlásí kriticky slabou baterii. Co uděláš?',
    a: [
      'Přistanu na nejbližším bezpečném místě, i když není u mě',
      'Zkusím doletět až domů za každou cenu',
      'Vystoupám výš, abych měl lepší signál',
      'Nechám dron viset, dokud se baterie nevybije',
    ],
    explain:
      'Řízené přistání na bezpečném místě je lepší než nekontrolovaný pád cestou.',
  },
  {
    id: 'b15',
    topic: 'bezpecnost',
    q: 'Dron ztratí GNSS a začne pomalu driftovat ve větru. Co uděláš?',
    a: [
      'Převezmu ruční řízení, kompenzuji drift, přiblížím dron a přistanu',
      'Pustím páky, dron se srovná sám',
      'Spustím RTH a odejdu',
      'Vystoupám na 120 m',
    ],
    explain:
      'V ATTI dron nedrží polohu a RTH bez GNSS nefunguje. Musíš ho aktivně řídit.',
  },
  {
    id: 'b16',
    topic: 'bezpecnost',
    q: 'Dron přestal reagovat a odlétá směrem k letišti. Co je nejsprávnější?',
    a: [
      'Zkusit RTH, zaznamenat poslední polohu a směr a neprodleně informovat (např. linku 112)',
      'Nic nedělat a doufat, že se vrátí',
      'Odejít, aby mě nikdo nespojil s dronem',
      'Vypnout ovladač, dron pak přistane sám',
    ],
    explain:
      'Dron u letiště ohrožuje letadla. Rychlá informace pomůže zabránit nehodě.',
  },
  {
    id: 'b17',
    topic: 'bezpecnost',
    q: 'Během letu se do prostoru pod dronem nečekaně dostane skupina lidí. Co uděláš?',
    a: [
      'Přesunu dron nad volné místo, zvětším odstup, případně přistanu',
      'Zůstanu nad nimi, dron C0 nad lidmi létat smí',
      'Rychle proletím těsně nad nimi',
      'Klesnu k nim, aby dron lépe viděli',
    ],
    explain: 'Pilot musí na změny reagovat a riziko pro lidi snižovat.',
  },
  {
    id: 'b18',
    topic: 'bezpecnost',
    q: 'Jak nejlépe snížíš riziko pro lidi na zemi?',
    a: [
      'Nelétám nad lidmi, držím odstup a v jejich blízkosti letím pomalu',
      'Létám co nejvýš',
      'Létám co nejrychleji, aby byl dron nad lidmi co nejkratší dobu',
      'Vypnu senzory překážek, aby dron nebrzdil',
    ],
    explain:
      'Vzdálenost a nízká rychlost (nízká energie) jsou nejúčinnější ochrana.',
  },

  // ───────────── Provozní postupy ─────────────
  {
    id: 'o01',
    topic: 'postupy',
    q: 'V jakém pořadí obvykle zapínáš ovladač a dron?',
    a: [
      'Nejdřív ovladač, potom dron',
      'Nejdřív dron, potom ovladač',
      'Na pořadí nezáleží',
      'Oba současně',
    ],
    explain:
      'Dron se tak hned po zapnutí spojí s ovladačem a nikdy není „bez řízení". (Vždy se řiď návodem výrobce.)',
  },
  {
    id: 'o02',
    topic: 'postupy',
    q: 'V jakém pořadí obvykle vypínáš dron a ovladač po přistání?',
    a: [
      'Nejdřív dron, potom ovladač',
      'Nejdřív ovladač, potom dron',
      'Na pořadí nezáleží',
      'Ovladač se nevypíná, jen dron',
    ],
    explain:
      'Obrácené pořadí než při zapínání – dron nikdy nezůstane zapnutý bez spojení s ovladačem.',
  },
  {
    id: 'o03',
    topic: 'postupy',
    q: 'Jaký bývá vítr ve výšce 100 m ve srovnání s větrem u země?',
    a: [
      'Obvykle silnější',
      'Obvykle slabší',
      'Vždy stejný',
      'Ve výšce vítr nefouká',
    ],
    explain:
      'U země vítr brzdí tření o terén a překážky. Ve výšce může být výrazně silnější.',
  },
  {
    id: 'o04',
    topic: 'postupy',
    q: 'Fouká mírný vítr. Kterým směrem je rozumné letět na začátku letu?',
    a: [
      'Proti větru – návrat s vybitější baterií pak bude po větru',
      'Po větru – je to rychlejší',
      'Na směru nezáleží',
      'Kolmo k větru',
    ],
    explain:
      'Když se vracíš proti větru se slabou baterií, nemusíš to stihnout.',
  },
  {
    id: 'o05',
    topic: 'postupy',
    q: 'Kde lze za větru očekávat turbulence?',
    a: [
      'Na závětrné straně budov, stromů a hran terénu',
      'Nad rovnou loukou na návětrné straně',
      'Turbulence vznikají jen za bouřky',
      'Jen ve výšce nad 100 m',
    ],
    explain:
      'Za překážkou se proudění trhá a vytváří víry, které mohou dronem náhle hodit.',
  },
  {
    id: 'o06',
    topic: 'postupy',
    q: 'Začíná pršet. Co uděláš, když návod dron neoznačuje jako vodotěsný?',
    a: [
      'Ukončím let a přistanu',
      'Poletím výš nad déšť',
      'Pokračuji, malý déšť nevadí',
      'Zrychlím, aby na dron padalo méně kapek',
    ],
    explain:
      'Voda může způsobit zkrat elektroniky a pád. Většina malých dronů vodotěsná není.',
  },
  {
    id: 'o07',
    topic: 'postupy',
    q: 'Za jakých podmínek hrozí námraza na vrtulích?',
    a: [
      'Při teplotách kolem nuly a vysoké vlhkosti (mlha, mrholení)',
      'Při teplotách nad 25 °C',
      'Jen v zimě nad 2 000 m n. m.',
      'Za jasného suchého počasí',
    ],
    explain: 'Námraza mění tvar vrtule, snižuje vztlak a může vést k pádu.',
  },
  {
    id: 'o08',
    topic: 'postupy',
    q: 'Kdy se máš vrátit k přistání?',
    a: [
      'Včas, s rezervou baterie (např. 20–30 %) a s ohledem na vítr a vzdálenost',
      'Až když dron začne sám klesat',
      'Až při 0 %',
      'Až po upozornění na kritickou baterii',
    ],
    explain:
      'Rezerva ti dá prostor na nečekané situace – vítr, objíždění překážky, opakované přistání.',
  },
  {
    id: 'o09',
    topic: 'postupy',
    q: 'Co je vhodné udělat bezprostředně po vzletu?',
    a: [
      'Chvíli viset ve výšce 2–3 m a ověřit, že dron stabilně drží polohu a reaguje',
      'Hned vystoupat na maximální výšku',
      'Okamžitě odletět co nejdál',
      'Vypnout senzory překážek',
    ],
    explain:
      'Problémy (kompas, vrtule, GNSS) se nejbezpečněji odhalí nízko u tebe.',
  },
  {
    id: 'o10',
    topic: 'postupy',
    q: 'Co patří do předletové kontroly?',
    a: [
      'Stav vrtulí a rámu, nabité a zajištěné baterie, sundaná krytka gimbalu, stav kompasu/GNSS',
      'Jen nabití baterie',
      'Jen kontrola volného místa na kartě',
      'Nic, moderní drony se kontrolují samy',
    ],
    explain: 'Většině nehod zabrání jednoduchá vizuální a softwarová kontrola.',
  },
  {
    id: 'o11',
    topic: 'postupy',
    q: 'Co ověříš při plánování letu?',
    a: [
      'Zeměpisné zóny a NOTAM, počasí, místo (překážky, lidé), potřebné souhlasy a případné vyznačení letu',
      'Jen předpověď počasí',
      'Jen jestli mám nabitý telefon',
      'Jen jestli mám na kartě místo',
    ],
    explain:
      'Dobrá příprava odhalí většinu problémů ještě před cestou na místo.',
  },
  {
    id: 'o12',
    topic: 'postupy',
    q: 'Ztratil jsi přehled o tom, kam je dron natočený. Co ti pomůže?',
    a: [
      'Zastavit, nechat dron viset a krátkým pohybem nebo pomocí mapy v aplikaci zjistit jeho orientaci',
      'Prudce stoupat',
      'Plnou rychlostí letět jedním směrem',
      'Vypnout motory a začít znovu',
    ],
    explain:
      'Dron v GNSS režimu v klidu drží polohu – máš čas se zorientovat. Pomůže i natočit dron čelem od sebe.',
  },
  {
    id: 'o13',
    topic: 'postupy',
    q: 'Na co dát pozor při nízkém letu nad vodní hladinou?',
    a: [
      'Spodní optické senzory nemusí nad vodou fungovat správně a dron může nečekaně klesat nebo driftovat',
      'Voda zlepšuje signál GNSS',
      'Nad vodou neplatí výškový limit',
      'Nad vodou se baterie vybíjí pomaleji',
    ],
    explain:
      'Lesklá nebo pohyblivá hladina mate senzory. Létej nad vodou výš a s rezervou.',
  },
  {
    id: 'o14',
    topic: 'postupy',
    q: 'Proč prohlédnout místo letu i osobně, když už jsi ho viděl na satelitní mapě?',
    a: [
      'Mapa neukáže aktuální překážky – nové dráty, jeřáby, lidi nebo zvířata',
      'Není to potřeba, mapa stačí',
      'Kvůli kalibraci GNSS',
      'Protože to vyžaduje ÚCL u každého letu',
    ],
    explain:
      'Dráty elektrického vedení jsou na mapách i na displeji téměř neviditelné.',
  },
  {
    id: 'o15',
    topic: 'postupy',
    q: 'Po letu je baterie horká. Co uděláš, než ji začneš nabíjet?',
    a: [
      'Nechám ji vychladnout',
      'Hned ji nabiju, dokud je teplá',
      'Dám ji do mrazáku',
      'Poliju ji vodou, aby rychleji vychladla',
    ],
    explain: 'Nabíjení horké baterie ji poškozuje a zvyšuje riziko požáru.',
  },
  {
    id: 'o16',
    topic: 'postupy',
    q: 'Co vyjadřuje index Kp, který ukazují některé aplikace pro piloty dronů?',
    a: [
      'Geomagnetickou aktivitu, která může zhoršit přesnost GNSS a kompasu',
      'Sílu větru ve výšce 120 m',
      'Kvalitu připojení k internetu',
      'Počet dronů v okolí',
    ],
    explain:
      'Při vysokém Kp (zhruba 5 a výš) buď opatrnější – navigace může být méně přesná.',
  },
  {
    id: 'o17',
    topic: 'postupy',
    q: 'Výrobce uvádí odolnost dronu proti větru do 10,7 m/s. Předpověď hlásí ve výšce nárazy 13 m/s. Co uděláš?',
    a: [
      'Nepoletím – vítr překračuje limity výrobce',
      'Poletím, ale jen nízko',
      'Poletím, limity výrobce jsou jen doporučení',
      'Poletím po větru, aby to dron zvládl',
    ],
    explain:
      'Dron musí být provozován v mezích návodu. Silnější vítr ho může odfouknout pryč.',
  },
  {
    id: 'o18',
    topic: 'postupy',
    q: 'Plánuješ let v podvečer. Co bys měl vědět?',
    a: [
      'Kdy zapadá slunce a jak rychle se zhorší viditelnost – dron musíš stále vidět',
      'Nic, světlo nehraje roli',
      'Po západu slunce je let v otevřené kategorii zakázán',
      'Že v noci neplatí výškový limit',
    ],
    explain:
      'Noční let povolen je, ale za šera se dron i překážky špatně rozeznávají.',
  },
  {
    id: 'o19',
    topic: 'postupy',
    q: 'Je horký letní den. Na co si dát pozor?',
    a: [
      'Na termické stoupavé proudy, přehřívání baterie a elektroniky a vlastní dehydrataci',
      'Na námrazu vrtulí',
      'V létě nehrozí žádná zvláštní rizika',
      'Na silnější signál GNSS',
    ],
    explain:
      'Nad rozpáleným asfaltem nebo polem vznikají stoupavé proudy, které dronem házejí.',
  },
  {
    id: 'o20',
    topic: 'postupy',
    q: 'Chceš bezpečně přistát, ale v místě přistání stojí lidé. Co uděláš?',
    a: [
      'Požádám je o uvolnění místa nebo přistanu jinde na bezpečném místě',
      'Přistanu mezi nimi, dron je malý',
      'Nechám dron spadnout vedle nich',
      'Budu nad nimi viset, dokud neodejdou, i s vybitou baterií',
    ],
    explain: 'Místo přistání musí být volné. Rotující vrtule mohou zranit.',
  },

  // ───────────── Lidský faktor ─────────────
  {
    id: 'c01',
    topic: 'clovek',
    q: 'Smíš řídit dron po požití alkoholu?',
    a: [
      'Ne – pilot nesmí létat pod vlivem alkoholu ani jiných návykových látek',
      'Ano, do jednoho piva',
      'Ano, s dronem C0',
      'Ano, pokud nelétám nad lidmi',
    ],
    explain:
      'Alkohol zhoršuje reakce, vnímání i úsudek. Policie i ÚCL mohou u pilota provést kontrolu na alkohol.',
  },
  {
    id: 'c02',
    topic: 'clovek',
    q: 'Bereš lék, na jehož příbalovém letáku je varování, že může způsobit ospalost. Co uděláš?',
    a: [
      'Nepoletím, dokud účinek nepomine',
      'Poletím, léky nejsou alkohol',
      'Poletím, ale jen krátce',
      'Poletím, když si dám kávu',
    ],
    explain:
      'Pilot nesmí létat, pokud je jeho způsobilost snížena léky, únavou nebo nemocí.',
  },
  {
    id: 'c03',
    topic: 'clovek',
    q: 'K čemu slouží kontrolní seznam IMSAFE?',
    a: [
      'K ověření vlastní způsobilosti k letu (nemoc, léky, stres, alkohol, únava, jídlo)',
      'K předletové kontrole dronu',
      'K nastavení RTH',
      'K vyplnění registrace',
    ],
    explain:
      'Illness, Medication, Stress, Alcohol, Fatigue, Eating – rychlá sebekontrola pilota.',
  },
  {
    id: 'c04',
    topic: 'clovek',
    q: 'Proč je obtížné odhadnout vzdálenost dronu na obloze?',
    a: [
      'Malý objekt bez okolních referenčních bodů vypadá dál, než je, a chybí vnímání hloubky',
      'Protože dron mění barvu',
      'Odhad vzdálenosti je vždy přesný',
      'Protože dron je vždy blíž, než se zdá',
    ],
    explain:
      'Proto se snadno stane, že dron narazí do stromu, který „byl daleko za ním".',
  },
  {
    id: 'c05',
    topic: 'clovek',
    q: 'Co je nebezpečné na dlouhém sledování obrazu na displeji (head-down)?',
    a: [
      'Ztrácíš přehled o okolí dronu – nevidíš blížící se letadla a překážky',
      'Vybíjí se rychleji baterie dronu',
      'Nic, displej ukazuje vše',
      'Dron se přepne do režimu ATTI',
    ],
    explain:
      'Pravidelně zvedej oči k dronu a obloze. Kamera vidí jen úzký výsek.',
  },
  {
    id: 'c06',
    topic: 'clovek',
    q: 'Obraz z kamery dronu má zpoždění. Co to znamená pro řízení?',
    a: [
      'Dron je ve skutečnosti už dál, než ukazuje obraz – manévruj s rezervou',
      'Nic, zpoždění je zanedbatelné vždy',
      'Dron reaguje na povely obráceně',
      'Dron automaticky zpomalí',
    ],
    explain:
      'Zpoždění a širokoúhlý objektiv zkreslují odhad vzdálenosti od překážek.',
  },
  {
    id: 'c07',
    topic: 'clovek',
    q: 'Jak se vyhneš oslnění sluncem při letu?',
    a: [
      'Naplánuji let tak, abych nemusel dlouho sledovat dron proti slunci',
      'Budu se dívat jen na displej',
      'Poletím dron výš, aby byl nad sluncem',
      'Zavřu jedno oko',
    ],
    explain:
      'Při oslnění ztratíš dron z dohledu. Pomůžou i sluneční brýle a správná poloha pilota.',
  },
  {
    id: 'c08',
    topic: 'clovek',
    q: 'Kamarádi tě přemlouvají ještě na „jeden poslední záběr", ale baterie má 25 % a začíná foukat. Co uděláš?',
    a: [
      'Odmítnu a vrátím se s dronem k přistání',
      'Zkusím to rychle, kamarádi to chtějí',
      'Poletím, ale vypnu varování baterie',
      'Předám ovladač kamarádovi',
    ],
    explain:
      'Tlak okolí a „záběr za každou cenu" patří mezi nejčastější příčiny nehod.',
  },
  {
    id: 'c09',
    topic: 'clovek',
    q: 'Co pomůže, když řídíš dron, ovládáš kameru a zároveň musíš hlídat okolí?',
    a: [
      'Pozorovatel, který hlídá okolí a dron, zatímco se soustředíš na řízení',
      'Létat rychleji, aby byl let kratší',
      'Vypnout senzory překážek',
      'Létat výš, kde nic není',
    ],
    explain:
      'Přetížení pilota zvyšuje riziko chyby. Rozdělení úkolů ho snižuje.',
  },
  {
    id: 'c10',
    topic: 'clovek',
    q: 'Během letu na tebe začne mluvit zvědavý kolemjdoucí. Co uděláš?',
    a: [
      'Nejdřív zajistím dron (vis na bezpečném místě nebo přistanu), pak se mu věnuji',
      'Odložím ovladač a budu se mu věnovat',
      'Budu řídit a zároveň mu vše vysvětlovat',
      'Dám mu ovladač, ať si to zkusí',
    ],
    explain: 'Rozptýlení je časté nebezpečí. Řízení dronu má vždy přednost.',
  },
  {
    id: 'c11',
    topic: 'clovek',
    q: 'Létáš celé odpoledne v horku a cítíš se unavený. Co je rozumné?',
    a: [
      'Udělat přestávku, napít se a další lety odložit, pokud únava nepomine',
      'Létat dál, únava na řízení dronu nemá vliv',
      'Létat rychleji, aby to bylo hotové',
      'Dát si energetický nápoj a pokračovat',
    ],
    explain: 'Únava a dehydratace zhoršují soustředění a rozhodování.',
  },
  {
    id: 'c12',
    topic: 'clovek',
    q: 'Dron je zdálky „těsně vedle" stromu. Jak si můžeš být jistý, že je před ním, a ne za ním?',
    a: [
      'Nemůžu – hloubku na dálku špatně odhadnu, proto držím od překážek velký odstup',
      'Podle velikosti dronu na obloze',
      'Podle zvuku motorů',
      'Podle barvy světel dronu',
    ],
    explain:
      'Dobrý pilot si nechává rezervu, protože ví, že jeho vnímání má omezení.',
  },
  {
    id: 'c13',
    topic: 'clovek',
    q: 'Proč nespoléhat jen na sluch při hlídání pilotovaných letadel?',
    a: [
      'Hluk dronu a okolí může přehlušit blížící se letadlo, a kluzák je téměř neslyšný',
      'Letadla jsou vždy slyšet na kilometry',
      'Sluch je spolehlivější než zrak',
      'Protože drony letadla automaticky detekují',
    ],
    explain: 'Kluzáky a paraglidy jsou tiché. Sleduj oblohu očima.',
  },

  // ───────────── Soukromí a osobní údaje ─────────────
  {
    id: 's01',
    topic: 'soukromi',
    q: 'Je fotografie nebo video, na kterém lze rozpoznat konkrétního člověka, osobním údajem?',
    a: [
      'Ano',
      'Ne, osobní údaje jsou jen jméno a rodné číslo',
      'Jen pokud je na snímku i jméno',
      'Jen pokud je záběr v rozlišení 4K',
    ],
    explain:
      'Osobním údajem je jakákoli informace o identifikovatelné osobě – včetně podoby, SPZ nebo adresy domu.',
  },
  {
    id: 's02',
    topic: 'soukromi',
    q: 'Který předpis EU upravuje ochranu osobních údajů?',
    a: [
      'Obecné nařízení o ochraně osobních údajů – GDPR (2016/679)',
      'Nařízení 2019/947',
      'Nařízení 2019/945',
      'Směrnice o hračkách',
    ],
    explain:
      'GDPR platí i pro záběry z dronu, pokud nejde o čistě osobní činnost.',
  },
  {
    id: 's03',
    topic: 'soukromi',
    q: 'Kdy se na tvé záběry z dronu GDPR obvykle NEvztahuje?',
    a: [
      'Při čistě osobní či domácí činnosti – např. rodinné video jen pro vlastní potřebu',
      'Nikdy, GDPR platí vždy',
      'Kdykoli létám rekreačně, i když video zveřejním',
      'Když letím výš než 50 m',
    ],
    explain:
      'Jakmile záběry zveřejníš nebo použiješ komerčně, už nejde o domácí činnost.',
  },
  {
    id: 's04',
    topic: 'soukromi',
    q: 'Chceš zveřejnit na internetu video, na kterém jsou dobře rozpoznatelní cizí lidé. Co uděláš?',
    a: [
      'Získám jejich souhlas, nebo je před zveřejněním znečitelním (rozmazání)',
      'Zveřejním ho, záběry z dronu jsou volné',
      'Stačí do popisku napsat, že jde o záběr z dronu',
      'Zveřejním ho jen na 24 hodin',
    ],
    explain:
      'Zveřejnění podoby obecně vyžaduje souhlas. Nejjednodušší je obličeje a SPZ rozmazat.',
  },
  {
    id: 's05',
    topic: 'soukromi',
    q: 'Je v pořádku dronem nahlížet do oken nebo na zahradu sousedů, pokud nic nenahráváš?',
    a: [
      'Ne, i bez nahrávání jde o zásah do soukromí',
      'Ano, pokud nenahrávám',
      'Ano, pokud letím výš než 30 m',
      'Ano, pokud je to jen chvilka',
    ],
    explain:
      'Soukromí chrání i občanský zákoník – sledování lidí v jejich obydlí je nepřípustné.',
  },
  {
    id: 's06',
    topic: 'soukromi',
    q: 'Který úřad v Česku dohlíží na ochranu osobních údajů?',
    a: [
      'Úřad pro ochranu osobních údajů (ÚOOÚ)',
      'Úřad pro civilní letectví (ÚCL)',
      'Řízení letového provozu ČR',
      'Český telekomunikační úřad',
    ],
    explain: 'ÚOOÚ řeší stížnosti na porušení GDPR, včetně natáčení drony.',
  },
  {
    id: 's07',
    topic: 'soukromi',
    q: 'Co znamená zásada minimalizace údajů při létání s kamerou?',
    a: [
      'Natáčet a uchovávat jen to, co opravdu potřebuji',
      'Natáčet v co nejnižším rozlišení',
      'Létat co nejkratší dobu',
      'Používat co nejmenší paměťovou kartu',
    ],
    explain:
      'Když kameru nepotřebuješ, natoč ji jinam nebo nenahrávej. Nepotřebné záznamy maž.',
  },
  {
    id: 's08',
    topic: 'soukromi',
    q: 'Který předpis v Česku chrání podobu a soukromí člověka?',
    a: [
      'Občanský zákoník',
      'Zákon o silničním provozu',
      'Nařízení 2019/945',
      'Zákon o ochraně přírody',
    ],
    explain:
      'Občanský zákoník (§ 84 a násl.) chrání podobu a soukromí. Pořídit a šířit podobu lze obecně jen se svolením.',
  },
  {
    id: 's09',
    topic: 'soukromi',
    q: 'Proč se musí registrovat i provozovatelé dronů lehčích než 250 g, pokud mají kameru?',
    a: [
      'Protože kamera může zachytit osobní údaje a ohrozit soukromí',
      'Protože jsou rychlejší než těžší drony',
      'Kvůli placení daně z dronů',
      'Protože jsou hlučnější',
    ],
    explain:
      'Registrace umožňuje dohledat provozovatele, pokud dojde k zásahu do soukromí nebo jiné nehodě.',
  },
  {
    id: 's10',
    topic: 'soukromi',
    q: 'Soused tě požádá, abys smazal záznam, na kterém je zachycen na své zahradě. Co uděláš?',
    a: [
      'Vyhovím mu a záznam smažu (případně ho z něj odstraním)',
      'Odmítnu, záznam je můj',
      'Smažu ho, až za rok',
      'Pošlu mu kopii a originál si nechám',
    ],
    explain:
      'Lidé mají právo na ochranu soukromí a podle GDPR i právo na výmaz.',
  },
  {
    id: 's11',
    topic: 'soukromi',
    q: 'Jak by sis měl naplánovat let, aby co nejméně zasahoval do soukromí?',
    a: [
      'Vést trasu mimo soukromé pozemky a lidi a kameru zapínat jen tam, kde ji potřebuji',
      'Létat co nejvýš a nahrávat vše',
      'Létat jen v noci',
      'Létat co nejrychleji',
    ],
    explain: 'Ochrana soukromí začíná u plánování – tzv. privacy by design.',
  },
  {
    id: 's12',
    topic: 'soukromi',
    q: 'Jak zacházet se záznamy z dronu, na kterých jsou osobní údaje?',
    a: [
      'Uchovávat je zabezpečeně a nepotřebné mazat',
      'Nahrát je veřejně na cloud',
      'Sdílet je s kýmkoli, kdo o ně požádá',
      'Uchovávat je navždy pro jistotu',
    ],
    explain: 'Za bezpečnost osobních údajů, které jsi pořídil, odpovídáš ty.',
  },

  // ───────────── Pojištění ─────────────
  {
    id: 'i01',
    topic: 'pojisteni',
    q: 'Kdo odpovídá za škodu, kterou způsobí dron?',
    a: [
      'Provozovatel dronu',
      'Výrobce dronu',
      'Stát',
      'Nikdo, pokud šlo o nehodu',
    ],
    explain:
      'Provozovatel odpovídá za škodu způsobenou provozem dronu – i když ji nezavinil úmyslně.',
  },
  {
    id: 'i02',
    topic: 'pojisteni',
    q: 'Co kryje pojištění odpovědnosti provozovatele dronu?',
    a: [
      'Škody, které dron způsobí jiným osobám (na zdraví a majetku)',
      'Poškození vlastního dronu',
      'Krádež dronu',
      'Pokuty za porušení pravidel',
    ],
    explain:
      'Pojištění odpovědnosti chrání před nároky třetích osob. Na vlastní dron je havarijní pojištění.',
  },
  {
    id: 'i03',
    topic: 'pojisteni',
    q: 'Jaké pojištění kryje poškození nebo ztrátu tvého vlastního dronu?',
    a: [
      'Havarijní pojištění',
      'Pojištění odpovědnosti',
      'Cestovní pojištění léčebných výloh',
      'Povinné ručení',
    ],
    explain:
      'Havarijní pojištění se sjednává dobrovolně, často přímo u výrobce nebo prodejce.',
  },
  {
    id: 'i04',
    topic: 'pojisteni',
    q: 'Máš pojištění odpovědnosti v občanském životě (k domácnosti). Kryje automaticky škody způsobené dronem?',
    a: [
      'Ne vždy – mnoho smluv drony vylučuje, je potřeba ověřit podmínky',
      'Ano, vždy',
      'Ano, ale jen v zahraničí',
      'Ano, pokud je dron lehčí než 250 g',
    ],
    explain:
      'Přečti si pojistné podmínky nebo se zeptej pojišťovny, případně si sjednej pojištění přímo pro drony.',
  },
  {
    id: 'i05',
    topic: 'pojisteni',
    q: 'Co je „limit pojistného plnění"?',
    a: [
      'Nejvyšší částka, kterou pojišťovna za jednu škodu zaplatí',
      'Částka, kterou platíš za pojištění měsíčně',
      'Nejvyšší rychlost dronu, kterou pojišťovna povoluje',
      'Počet škod, které smíš za rok nahlásit',
    ],
    explain: 'Škodu nad limitem plnění platí provozovatel ze svého.',
  },
  {
    id: 'i06',
    topic: 'pojisteni',
    q: 'Co je spoluúčast?',
    a: [
      'Část škody, kterou platíš sám',
      'Podíl pojišťovny na zisku',
      'Částka, kterou dostaneš zpět po roce bez škody',
      'Poplatek za uzavření smlouvy',
    ],
    explain:
      'Např. při spoluúčasti 1 000 Kč zaplatíš z každé škody prvních 1 000 Kč.',
  },
  {
    id: 'i07',
    topic: 'pojisteni',
    q: 'Způsobíš škodu při letu v zakázané zóně. Jak může reagovat pojišťovna?',
    a: [
      'Může plnění snížit, odmítnout nebo po tobě později požadovat vrácení peněz',
      'Musí zaplatit vždy v plné výši',
      'Zaplatí dvojnásobek',
      'Škodu automaticky uhradí stát',
    ],
    explain:
      'Porušení pravidel bývá ve smlouvách důvodem ke krácení plnění nebo k regresu.',
  },
  {
    id: 'i08',
    topic: 'pojisteni',
    q: 'Je v Česku povinné pojištění odpovědnosti pro let s dronem do 250 g v podkategorii A1?',
    a: [
      'Ne – povinné je pro A2, pro A3 s dronem nad 4 kg a pro specifickou kategorii; přesto se doporučuje',
      'Ano, pro každý dron bez výjimky',
      'Ano, ale jen při letu nad lidmi',
      'Ano, pokud má dron kameru',
    ],
    explain:
      'Tak to od 1. 1. 2023 stanoví zákon o civilním letectví (§ 54d). Starší materiály uvádějí jiná, už neplatná pravidla.',
  },
  {
    id: 'i09',
    topic: 'pojisteni',
    q: 'Chystáš se létat v zahraničí. Co si u pojištění ověříš?',
    a: [
      'Územní platnost – zda pojištění platí i v dané zemi',
      'Nic, pojištění platí automaticky celosvětově',
      'Jen výši měsíční platby',
      'Jen barvu pojistné karty',
    ],
    explain: 'Některé smlouvy platí jen na území ČR.',
  },
  {
    id: 'i10',
    topic: 'pojisteni',
    q: 'Jaký je v Česku minimální limit pojistného plnění pro povinné pojištění v podkategorii A2?',
    a: [
      '1 000 000 Kč na jednu událost',
      '100 000 Kč',
      '250 000 Kč ročně',
      '10 000 000 Kč',
    ],
    explain:
      'Pro A2 a A3 (nad 4 kg) stanoví vyhláška limit alespoň 1 milion Kč na událost.',
  },
  {
    id: 'i11',
    topic: 'pojisteni',
    q: 'Který český zákon stanoví, kdy je pojištění odpovědnosti provozovatele dronu povinné?',
    a: [
      'Zákon č. 49/1997 Sb., o civilním letectví',
      'Zákon o silničním provozu',
      'Občanský zákoník',
      'Zákon o ochraně přírody a krajiny',
    ],
    explain:
      'Evropské nařízení nechává povinné pojištění malých dronů na státech – v Česku ho řeší zákon o civilním letectví.',
  },

  // ───────────── Ochrana před zneužitím ─────────────
  {
    id: 'x01',
    topic: 'ochrana',
    q: 'Jaký je rozdíl mezi „safety" a „security"?',
    a: [
      'Safety = předcházení nehodám, security = ochrana před úmyslným zneužitím',
      'Jde o totéž',
      'Safety = ochrana dat, security = ochrana zdraví',
      'Safety platí pro letadla, security pro drony',
    ],
    explain: 'Security řeší krádeže, hackerské útoky, pašování nebo špehování.',
  },
  {
    id: 'x02',
    topic: 'ochrana',
    q: 'K čemu slouží dálková identifikace (Remote ID)?',
    a: [
      'Umožňuje na dálku zjistit identitu provozovatele a polohu dronu a pilota',
      'Zvyšuje dosah ovladače',
      'Automaticky hlásí zóny',
      'Slouží k odemčení zón',
    ],
    explain:
      'Remote ID pomáhá úřadům a policii identifikovat drony ve vzduchu. Povinné je u tříd C1–C3; dron C0 ho mít nemusí.',
  },
  {
    id: 'x03',
    topic: 'ochrana',
    q: 'Odkud stahovat firmware a aplikace pro dron?',
    a: [
      'Jen z oficiálních zdrojů výrobce',
      'Z jakéhokoli fóra, kde je nejnovější verze',
      'Od kamarádů přes USB',
      'Z odkazu v e-mailu od neznámého odesílatele',
    ],
    explain:
      'Neoficiální software může obsahovat malware nebo vypnout bezpečnostní funkce.',
  },
  {
    id: 'x04',
    topic: 'ochrana',
    q: 'Na internetu najdeš úpravu firmwaru, která odemyká zakázané zóny a výškový limit. Co uděláš?',
    a: [
      'Nepoužiji ji – obchází bezpečnostní funkce a může vést k porušení zákona',
      'Použiji ji, létal bych pak volněji',
      'Použiji ji jen na dovolené',
      'Použiji ji, ale jen v noci',
    ],
    explain:
      'Úpravy obcházející limity zvyšují riziko a dron pak nemusí splňovat podmínky své třídy.',
  },
  {
    id: 'x05',
    topic: 'ochrana',
    q: 'Jak zabezpečit účet v aplikaci dronu?',
    a: [
      'Silným unikátním heslem a dvoufaktorovým ověřením',
      'Heslem 1234, abych ho nezapomněl',
      'Sdílet heslo s kamarády',
      'Stejným heslem jako všude jinde',
    ],
    explain:
      'Účet obsahuje letové záznamy, polohy a fotky – cenná data pro útočníka.',
  },
  {
    id: 'x06',
    topic: 'ochrana',
    q: 'Někdo ti ukradl dron. Co uděláš?',
    a: [
      'Oznámím krádež policii',
      'Nic, registrace se ruší sama',
      'Koupím nový se stejným číslem a nic neřeším',
      'Zveřejním na sociálních sítích adresu podezřelého',
    ],
    explain:
      'Zloděj by mohl s dronem nesoucím tvé registrační číslo páchat škody.',
  },
  {
    id: 'x07',
    topic: 'ochrana',
    q: 'U věznice vidíš dron, který tam opakovaně přilétá a vznáší se nad zdí. Co uděláš?',
    a: [
      'Oznámím to policii (158 nebo 112)',
      'Pokusím se ho sestřelit',
      'Nebudu nic řešit',
      'Pošlu na něj svůj dron, abych ho vytlačil',
    ],
    explain:
      'Drony se zneužívají k pašování do věznic. Nikdy nezasahuj sám – volej policii.',
  },
  {
    id: 'x08',
    topic: 'ochrana',
    q: 'Co je „spoofing" GNSS?',
    a: [
      'Podvržení falešného satelitního signálu, které zmate navigaci dronu',
      'Úplné vypnutí GNSS satelitů',
      'Kalibrace GPS',
      'Zrychlení dronu',
    ],
    explain:
      'Při spoofingu si dron myslí, že je jinde. Jamming naopak signál zahlušuje (ruší).',
  },
  {
    id: 'x09',
    topic: 'ochrana',
    q: 'Co je „jamming"?',
    a: [
      'Rušení rádiového nebo satelitního signálu, které může přerušit spojení',
      'Druh letového režimu',
      'Kontrola dronu policií',
      'Přetížení paměťové karty',
    ],
    explain:
      'Rušičky se používají u citlivých objektů. Pokud se dron chová podivně, přeruš let.',
  },
  {
    id: 'x10',
    topic: 'ochrana',
    q: 'Během letu tě kontroluje policista. Co uděláš?',
    a: [
      'Bezpečně přistanu a prokážu se totožností a dokladem o způsobilosti',
      'Poletím dál, dokud nevybiju baterii',
      'Odletím jinam',
      'Ukážu mu jen registrační číslo na dronu a pokračuji',
    ],
    explain:
      'Pilot musí na požádání předložit doklady a spolupracovat. Policie smí nařídit přerušení letu.',
  },
  {
    id: 'x11',
    topic: 'ochrana',
    q: 'Smíš létat nad jadernou elektrárnou, pokud ji chceš jen vyfotit?',
    a: [
      'Ne – kritická infrastruktura bývá v zakázaných nebo omezených prostorech',
      'Ano, s dronem C0',
      'Ano, ve výšce nad 100 m',
      'Ano, pokud nebudu fotit lidi',
    ],
    explain:
      'Elektrárny, věznice, vojenské objekty a další citlivá místa jsou chráněny zónami.',
  },
  {
    id: 'x12',
    topic: 'ochrana',
    q: 'Jak dron chráníš, když ho zrovna nepoužíváš?',
    a: [
      'Skladuji ho zabezpečeně a nenechávám ho bez dozoru (např. viditelně v autě)',
      'Nechávám ho v autě na zadním sedadle',
      'Půjčuji ho komukoli, kdo o něj požádá',
      'Nechávám ho zapnutý, aby ho šlo najít',
    ],
    explain:
      'Za dron s tvým registračním číslem odpovídáš ty – i když ho použije někdo jiný.',
  },
  {
    id: 'x13',
    topic: 'ochrana',
    q: 'Nad tvou zahradou opakovaně létá cizí dron. Co je správné?',
    a: [
      'Nezasahovat sám a obrátit se na policii',
      'Sestřelit ho',
      'Zapnout rušičku signálu',
      'Chytit ho do sítě vlastním dronem',
    ],
    explain:
      'Sestřelení nebo rušení je nebezpečné a nezákonné. Řešení přísluší policii.',
  },
];
