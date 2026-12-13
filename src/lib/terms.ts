export const EXAM_URL = 'https://dron.caa.gov.cz/';

/** Původní význam zkratky a český výklad. U českých zkratek je původní význam čeština. */
export const GLOSSARY: Record<string, string> = {
  'Remote ID': 'Remote Identification – dálková identifikace',
  'C2 link': 'Command and Control link – řídicí a povelové spojení',
  'P-mode': 'Positioning mode – polohový režim',
  'Li-Po': 'Lithium Polymer – lithium-polymerový článek',
  'Li-ion': 'Lithium-ion – lithium-iontový článek',
  IMSAFE:
    'Illness, Medication, Stress, Alcohol, Fatigue, Eating – nemoc, léky, stres, alkohol, únava, jídlo',
  NOTAM: 'Notice to Airmen – zpráva pro letce o dočasných omezeních',
  MTOM: 'Maximum Take-Off Mass – maximální vzletová hmotnost',
  GNSS: 'Global Navigation Satellite System – globální navigační družicový systém',
  VLOS: 'Visual Line of Sight – přímá viditelnost',
  EASA: 'European Union Aviation Safety Agency – Agentura Evropské unie pro bezpečnost letectví',
  GDPR: 'General Data Protection Regulation – obecné nařízení o ochraně osobních údajů',
  ÚZPLN: 'Ústav pro odborné zjišťování příčin leteckých nehod',
  ATTI: 'Attitude mode – režim attitude (drží náklon a výšku, ne polohu)',
  MCTR: 'Military Control Zone – vojenský řízený okrsek',
  UAS: 'Unmanned Aircraft System – bezpilotní systém',
  STS: 'Standard Scenario – standardní scénář',
  IMU: 'Inertial Measurement Unit – inerciální měřicí jednotka',
  GPS: 'Global Positioning System – globální polohový systém',
  ESC: 'Electronic Speed Controller – elektronický regulátor otáček',
  RTH: 'Return to Home – návrat domů',
  FPV: 'First Person View – pohled z první osoby',
  AMC: 'Acceptable Means of Compliance – přijatelné způsoby průkazu',
  CTR: 'Control Zone – řízený okrsek',
  ATZ: 'Aerodrome Traffic Zone – letištní provozní zóna',
  TRA: 'Temporary Reserved Area – dočasně rezervovaný prostor',
  TSA: 'Temporary Segregated Area – dočasně vyhrazený prostor',
  LKP: 'Prohibited – zakázaný prostor',
  LKR: 'Restricted – omezený prostor',
  LKD: 'Danger – nebezpečný prostor',
  HOP: 'hustě osídlené oblasti',
  SLZ: 'sportovní létající zařízení',
  IZS: 'integrovaný záchranný systém',
  SPZ: 'státní poznávací značka',
  ÚCL: 'Úřad pro civilní letectví',
  ŘLP: 'Řízení letového provozu',
  CZE: 'Czechia – Česko, kód státu v registračním čísle provozovatele',
  ToF: 'Time of Flight – měření doby letu signálu',
  ČR: 'Česká republika',
  EU: 'European Union – Evropská unie',
  UA: 'Unmanned Aircraft – bezpilotní letadlo',
  GM: 'Guidance Material – poradenský materiál',
  QR: 'Quick Response',
  Sb: 'Sbírka zákonů',
};

const HOSTS = ['dron.caa.gov.cz', 'dronemap.gov.cz', 'reporting.uzpln.cz'];

function esc(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const TOKENS = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);

const RE = new RegExp(
  [
    `(?<![\\p{L}\\p{N}.])(?:https?:\\/\\/)?(?:${HOSTS.map(esc).join('|')})(?:\\/[^\\s),.]*)?`,
    `(?<![\\p{L}\\p{N}])(?:${TOKENS.map(esc).join('|')})(?![\\p{L}])`,
  ].join('|'),
  'gu',
);

export interface Piece {
  type: 'text' | 'abbr' | 'link';
  text: string;
  title?: string;
  href?: string;
}

export function splitTerms(text: string, link: boolean): Piece[] {
  const out: Piece[] = [];
  let last = 0;
  for (const m of text.matchAll(RE)) {
    const i = m.index ?? 0;
    const raw = m[0];
    if (i > last) out.push({ type: 'text', text: text.slice(last, i) });
    const title = GLOSSARY[raw];
    // CZE87… je ukázkové registrační číslo, ne samotná zkratka státu.
    if (title && !(raw === 'CZE' && /\d/.test(text[i + raw.length] ?? ''))) {
      out.push({ type: 'abbr', text: raw, title });
    } else if (!title && link) {
      out.push({
        type: 'link',
        text: raw,
        href: raw.startsWith('http') ? raw : `https://${raw}`,
      });
    } else {
      out.push({ type: 'text', text: raw });
    }
    last = i + raw.length;
  }
  if (last < text.length) out.push({ type: 'text', text: text.slice(last) });
  return out;
}
