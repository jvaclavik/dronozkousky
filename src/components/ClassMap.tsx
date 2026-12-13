type Slot = false | { note?: string };

const ZONES = [
  { id: 'a1', code: 'A1', title: 'nad lidmi' },
  { id: 'a2', code: 'A2', title: '30 m / 5 m' },
  { id: 'a3', code: 'A3', title: '150 m od zástavby' },
] as const;

const yes = (note?: string): Slot => (note ? { note } : {});

const CLASSES: { code: string; mass: string; zones: Slot[] }[] = [
  { code: 'C0', mass: 'do 250 g', zones: [yes('nad lidi'), false, yes()] },
  { code: 'C1', mass: 'do 900 g', zones: [yes('ne nad ně'), false, yes()] },
  { code: 'C2', mass: 'do 4 kg', zones: [false, yes('certifikát'), yes()] },
  { code: 'C3', mass: 'do 25 kg', zones: [false, false, yes()] },
  { code: 'C4', mass: 'do 25 kg', zones: [false, false, yes('model')] },
];

function cellLabel(code: string, zone: string, slot: Slot) {
  if (!slot) return `${code} v ${zone} nesmí`;
  return slot.note
    ? `${code} v ${zone} smí, ${slot.note}`
    : `${code} v ${zone} smí`;
}

/** Štítek C (dron) proti podkategorii A (jak blízko lidí). */
export function ClassMap() {
  return (
    <div className="classmap">
      <div className="classmap-axis">
        <span>blíž k lidem</span>
        <span aria-hidden>→</span>
        <span>dál od lidí</span>
      </div>
      <div className="classmap-grid">
        <div />
        {ZONES.map((z) => (
          <div key={z.id} className={`classmap-h ${z.id}`}>
            <b>{z.code}</b>
            <small>{z.title}</small>
          </div>
        ))}
        {CLASSES.map((c) => (
          <div key={c.code} className="classmap-row">
            <div className="classmap-name">
              {c.code}
              <span>{c.mass}</span>
            </div>
            {c.zones.map((slot, i) => {
              const zone = ZONES[i];
              const on = slot !== false;
              return (
                <div
                  key={zone.id}
                  className={`classmap-cell ${zone.id} ${on ? 'on' : 'off'}`}
                  aria-label={cellLabel(c.code, zone.code, slot)}
                >
                  {on && slot ? (
                    <>
                      <span aria-hidden>✓</span>
                      {slot.note && <small>{slot.note}</small>}
                    </>
                  ) : (
                    <span aria-hidden>ne</span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <p className="classmap-foot">
        Plné pole znamená, že s tím dronem v té podkategorii smíš. C0 a C1
        podkategorii A2 přeskakují – ta je jen pro C2, a jen s certifikátem A2.
        Malý dron smí letět i daleko, v A3.
      </p>
    </div>
  );
}
