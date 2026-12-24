import { ReactNode } from 'react';

// Miniatyrene øverst på prosjektkortene. Hver av dem viser en liten bit av
// nettsiden den hører til, med samme farger og font som siden selv.
// Tall, navn og reiseruter er eksempler. Fargene er like i lys og mørk modus.

function Reiseregning() {
  return (
    <div className="pv pv-reise">
      <div className="pv-reise-rows">
        <div className="pv-row"><span>Hamar til Oslo, 120 km</span><span>420,00 kr</span></div>
        <div className="pv-row"><span>Parkering</span><span>85,00 kr</span></div>
        <div className="pv-row"><span>Bompenger</span><span>64,00 kr</span></div>
      </div>
      <div className="pv-reise-sum"><span>Sum til utbetaling</span><b>569,00 kr</b></div>
    </div>
  );
}

function Fakturalager() {
  return (
    <div className="pv pv-faktura">
      <div className="pv-faktura-ark">
        <div className="pv-row pv-faktura-topp"><b>Faktura</b><span>Nr. 1</span></div>
        <div className="pv-row pv-faktura-linje"><span>Plenklipping × 2</span><span>500,00 kr</span></div>
        <div className="pv-row pv-faktura-sum"><span>Å betale</span><span>500,00 kr</span></div>
      </div>
    </div>
  );
}

function Skolekalkulator() {
  return (
    <div className="pv pv-kalk">
      <svg viewBox="0 0 376 176" preserveAspectRatio="xMaxYMid slice" focusable="false">
        <path d="M208 120H368M240 8V168" stroke="#64748b" strokeWidth="1.5" fill="none" />
        <path d="M228 -6 Q288 294 348 -6" stroke="#2438d6" strokeWidth="3" fill="none" />
        <circle cx="264" cy="120" r="5" fill="#c79208" />
        <circle cx="312" cy="120" r="5" fill="#c79208" />
      </svg>
      <div className="pv-kalk-tekst">
        <i>x² − 4x + 3 = 0</i>
        <span>x = 1 eller x = 3</span>
      </div>
    </div>
  );
}

function Oppskriftslista() {
  const oppskrifter = [
    ['Norske pannekaker', '30 min', '#fde047'],
    ['Kyllingpasta', '25 min', '#fdba74'],
    ['Falafelbolle', '35 min', '#86efac'],
  ];
  return (
    <div className="pv pv-oppskrift">
      <b>Mine oppskrifter</b>
      {oppskrifter.map(([navn, tid, farge]) => (
        <div key={navn} className="pv-oppskrift-rad">
          <i style={{ background: farge }} />
          <span>{navn}</span>
          <span className="pv-dempet">{tid}</span>
        </div>
      ))}
    </div>
  );
}

function RailSync() {
  return (
    <div className="pv pv-rail">
      <div>
        <b>Avreise 3. juni</b>
        <span className="pv-rail-info">4 på turen</span>
      </div>
      <div className="pv-rail-rute">
        {['Oslo', 'København', 'Berlin', 'Praha'].map((stopp) => (
          <span key={stopp}><i />{stopp}</span>
        ))}
      </div>
    </div>
  );
}

function Dagens() {
  const spill: [string, boolean][] = [['Krillion', true], ['Wordle', true], ['Worldle', false]];
  return (
    <div className="pv pv-dagens">
      <div className="pv-row pv-dagens-topp"><b>Dagens</b><span>2 av 17</span></div>
      {spill.map(([navn, spilt]) => (
        <div key={navn} className="pv-row pv-dagens-rad">
          <span>{navn}</span>
          <svg width="20" height="20" viewBox="0 0 20 20" focusable="false">
            {spilt ? (
              <>
                <circle cx="10" cy="10" r="10" fill="#111315" />
                <path d="M5.5 10.5l3 3 6-6.5" stroke="#fff" strokeWidth="2" fill="none" />
              </>
            ) : (
              <circle cx="10" cy="10" r="9.25" stroke="#71767f" strokeWidth="1.5" fill="none" />
            )}
          </svg>
        </div>
      ))}
    </div>
  );
}

function Reisesirkel() {
  return (
    <div className="pv pv-sirkel">
      <svg viewBox="0 0 376 176" preserveAspectRatio="xMidYMid slice" focusable="false">
        <path d="M0 128C40 118 70 150 118 146S200 128 236 150 320 172 376 158V176H0Z" fill="#c2c8cb" />
        <path d="M200 0C214 22 262 26 268 0Z" fill="#dbe0dc" />
        <g stroke="#ffffff" fill="none">
          <path d="M-6 60C70 48 110 84 176 78S300 60 382 88" strokeWidth="7" />
          <path d="M96 -6C110 40 150 70 170 146M300 -6C286 50 262 100 270 150" strokeWidth="5" />
          <path d="M-6 100L96 92 176 112 380 122M20 -6L52 118M226 -6L220 148M340 -6L346 156M96 30L300 38" strokeWidth="3" />
        </g>
        <circle cx="292" cy="50" r="36" fill="rgba(180,83,9,.16)" stroke="#b45309" strokeWidth="2.5" />
        <circle cx="292" cy="50" r="12" fill="#b45309" />
        <circle cx="230" cy="122" r="36" fill="rgba(37,99,235,.16)" stroke="#2563eb" strokeWidth="2.5" />
        <circle cx="230" cy="122" r="12" fill="#2563eb" />
        <g fill="#ffffff" fontWeight="700" fontSize="14" textAnchor="middle">
          <text x="292" y="55">B</text>
          <text x="230" y="127">A</text>
        </g>
      </svg>
      <div className="pv-sirkel-avgang">
        <b>Gå om 13 min</b>
        <span>Buss B27 kl. 14:15</span>
      </div>
    </div>
  );
}

function LinkSwitcher() {
  return (
    <div className="pv pv-lenke">
      <span className="pv-lenke-fast">
        <b>Meny</b>
        <code>r.html?id=meny</code>
      </span>
      <span className="pv-lenke-linjer">
        <svg viewBox="0 0 60 100" preserveAspectRatio="none" focusable="false" fill="none" strokeWidth="2">
          <path d="M0 50C36 50 24 79 60 79" stroke="#c3c8ce" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
          <path d="M0 50C36 50 24 21 60 21" stroke="#8f5300" vectorEffect="non-scaling-stroke" />
        </svg>
      </span>
      <span className="pv-lenke-mal">
        <span>Høstmeny</span>
        <span>Vintermeny</span>
      </span>
    </div>
  );
}

const previews: Record<string, () => ReactNode> = {
  reiseregning: Reiseregning,
  fakturalager: Fakturalager,
  skolekalkulator: Skolekalkulator,
  oppskriftslista: Oppskriftslista,
  railsync: RailSync,
  dagens: Dagens,
  reisesirkel: Reisesirkel,
  linkswitcher: LinkSwitcher,
};

export function CardPreview({ id }: { id: string }) {
  const Preview = previews[id];
  if (!Preview) return null;
  return (
    <div className="card-preview" aria-hidden="true">
      <Preview />
    </div>
  );
}
