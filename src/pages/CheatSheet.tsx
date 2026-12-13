import { Printer } from 'lucide-react';
import { ClassMap } from '../components/ClassMap';
import { Rich } from '../components/ui';
import { GLOSSARY } from '../lib/terms';

const abbr = (key: string): [string, string] => [key, GLOSSARY[key]];

const GROUPS: { title: string; map?: boolean; rows: [string, string][] }[] = [
  {
    title: 'Čísla, která musíš znát',
    rows: [
      ['120 m', 'max. výška od nejbližšího bodu zemského povrchu'],
      ['< 250 g', 'MTOM dronu C0 (včetně příslušenství)'],
      ['19 m/s', 'max. rychlost C0 a C1'],
      ['< 25 kg', 'MTOM v otevřené kategorii'],
      ['50 m', 'max. vzdálenost od pilota v režimu follow-me'],
      [
        '105 m / 15 m / 50 m',
        'u překážky > 105 m lze na žádost vlastníka až 15 m nad ni, do 50 m od ní',
      ],
      [
        '30 m / 5 m',
        'A2: odstup od nezúčastněných osob / v režimu nízké rychlosti',
      ],
      [
        '150 m',
        'A3: odstup od obytných, obchodních, průmyslových a rekreačních oblastí',
      ],
      [
        '16 let',
        'minimální věk pilota v ČR (výjimky: C0 hračka, vlastní stavba < 250 g, přímý dohled)',
      ],
      [
        '1:1',
        'pravidlo pro oblast letu (výška 20 m → rezerva 20 m do všech stran)',
      ],
      ['½·m·v²', 'kinetická energie – 2× rychlost = 4× energie'],
    ],
  },
  {
    title: 'Online test u ÚCL',
    rows: [
      ['Kde', 'dron.caa.gov.cz – zdarma'],
      ['Formát', '40 otázek × 4 možnosti, 60 minut'],
      ['Úspěch', '≥ 75 % = 30 správných'],
      ['Platnost', '5 let, celá EU; prodloužení od 180 dní před koncem'],
      ['Pro C0', 'zákon vyžaduje jen znát návod – test je doporučený'],
    ],
  },
  {
    title: 'Registrace provozovatele',
    rows: [
      [
        'Kdy',
        '≥ 250 g, **nebo kamera** (i pod 250 g, kromě hraček), nebo > 80 J',
      ],
      ['Kdo', 'provozovatel (osoba), ne dron – jedno číslo pro všechny drony'],
      ['Číslo', 'CZE + 13 znaků na každý dron; 3 tajné znaky jen do Remote ID'],
      ['Změny', 'nahlásit do 15 dnů'],
    ],
  },
  {
    title: 'Podkategorie',
    map: true,
    rows: [
      ['Nikdy', 'nad shromážděním osob · shazovat materiál · nebezpečné zboží'],
    ],
  },
  {
    title: 'Zóny',
    rows: [
      [
        'DroneMap',
        'oficiální mapa zón (dronemap.gov.cz), od 9/2025 místo Dronview',
      ],
      ['LKP / LKR / LKD', 'zakázaný / omezený / nebezpečný prostor'],
      ['CTR / ATZ', 'řízený okrsek letiště / provozní zóna neřízeného letiště'],
      ['TRA / TSA', 'dočasně rezervovaný / vyhrazený prostor'],
      ['NOTAM', 'zpráva o dočasných omezeních'],
      ['LKR311–313', 'železnice · elektrárny a vedení · vodní zdroje'],
      ['LKR314–315', 'CTR řízených letišť · neřízená letiště, SLZ, heliporty'],
      [
        'LKR316',
        '**města (HOP)**: 1:1, nečekat přelet lidí (i v autech a za okny), vyznačit v DroneMap',
      ],
      ['LKR317–319', 'silnice · národní parky a chráněná území · obrana státu'],
      ['LKR320', 'LKP/LKR/LKD/TSA/TRA a NOTAM platí i pro drony'],
    ],
  },
  {
    title: 'Zkratky',
    rows: [
      abbr('EASA'),
      abbr('ÚCL'),
      abbr('ŘLP'),
      abbr('ÚZPLN'),
      abbr('AMC'),
      abbr('GM'),
      abbr('UAS'),
      abbr('UA'),
      abbr('MTOM'),
      abbr('VLOS'),
      abbr('FPV'),
      abbr('STS'),
      abbr('C2 link'),
      abbr('Remote ID'),
      abbr('CZE'),
      abbr('GNSS'),
      abbr('GPS'),
      abbr('IMU'),
      abbr('ESC'),
      abbr('RTH'),
      abbr('ATTI'),
      abbr('P-mode'),
      abbr('Li-Po'),
      abbr('Li-ion'),
      abbr('ToF'),
      abbr('LKP'),
      abbr('LKR'),
      abbr('LKD'),
      abbr('CTR'),
      abbr('MCTR'),
      abbr('ATZ'),
      abbr('TRA'),
      abbr('TSA'),
      abbr('NOTAM'),
      abbr('HOP'),
      abbr('SLZ'),
      abbr('GDPR'),
      abbr('IMSAFE'),
      abbr('IZS'),
      abbr('SPZ'),
      abbr('EU'),
      abbr('ČR'),
    ],
  },
  {
    title: 'Postupy',
    rows: [
      ['Zapnout', 'ovladač → dron'],
      ['Vypnout', 'dron → ovladač'],
      [
        'Před vzletem',
        'domovský bod, výška RTH nad překážky, krytka gimbalu dolů',
      ],
      [
        'Vítr',
        've výšce silnější; začni let proti větru; turbulence za překážkami',
      ],
      [
        'Baterie',
        'vracet se s rezervou 20–30 %; skladovat na 40–60 %; nafouklou nepoužívat',
      ],
      ['ATTI', 'bez GNSS – drží výšku, ne polohu; řídit ručně'],
      ['Letadlo', 'má vždy přednost – klesni, uhni, přistaň'],
      ['Zásah IZS', 'nelétat bez souhlasu záchranářů'],
    ],
  },
  {
    title: 'Ostatní',
    rows: [
      [
        'Pojištění',
        'povinné: A2, A3 > 4 kg, specifická (min. 1 mil. Kč). **A1 ne** – ale doporučené',
      ],
      [
        'Hlášení',
        'vážné zranění/úmrtí nebo letadlo → ÚZPLN (reporting.uzpln.cz)',
      ],
      ['Kontrola', 'policie/ÚCL: doklady, alkohol, přerušení letu'],
      [
        'GDPR',
        'rozpoznatelný člověk = osobní údaj; zveřejnění ≠ domácí činnost',
      ],
      ['IMSAFE', 'nemoc, léky, stres, alkohol, únava, jídlo'],
      [
        'Security',
        'úmyslné zneužití (krádež, hack, pašování) × safety = nehody',
      ],
    ],
  },
];

export function CheatSheet() {
  return (
    <div className="stack">
      <div className="row">
        <div className="page-head grow">
          <h1>Tahák</h1>
          <p className="muted">Vše podstatné na jedné stránce.</p>
        </div>
        <button className="btn sm no-print" onClick={() => window.print()}>
          <Printer size={16} /> Tisk
        </button>
      </div>
      {GROUPS.map((g) => (
        <div key={g.title} className="card stack-sm" style={{ padding: 14 }}>
          <h3>
            <Rich text={g.title} />
          </h3>
          {g.map && <ClassMap />}
          <div className="table-wrap">
            <table className="cheat">
              <tbody>
                {g.rows.map(([k, v]) => (
                  <tr key={k}>
                    <td>
                      <Rich text={k} />
                    </td>
                    <td>
                      <Rich text={v} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
      <p className="tiny muted center">
        <Rich text="Stav pravidel k prosinci 2026. Před letem vždy zkontroluj DroneMap a web ÚCL." />
      </p>
    </div>
  );
}
