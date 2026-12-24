export type IconName =
  | 'credit-card'
  | 'utensils'
  | 'routing'
  | 'plane'
  | 'calculator'
  | 'book-open'
  | 'train'
  | 'briefcase'
  | 'list-checks'
  | 'receipt'
  | 'map-pin';

/** Mønster øverst på bedriftskortene. Prosjektkortene bruker CardPreview. */
export type Motif = 'menu' | 'redirect' | 'nfc';

/** Prosjektets egen fargetone: accent i lys modus, accentDark i mørk modus. */
export interface ProjectTheme {
  accent: string;
  accentDark: string;
  motif?: Motif;
}

export type PrivateCategory = 'Verktøy' | 'Skole & Utdanning' | 'Hverdag & Fritid';

export interface Project {
  id: string;
  title: string;
  iconName: IconName;
  section: 'business' | 'private';
  category: 'Nettbutikk' | 'Bedriftsløsning' | PrivateCategory;
  tagline: string;
  description: string;
  detailedDescription: string;
  features: string[];
  url: string;
  ctaLabel?: string;
  isActive: boolean;
  statusBadge?: string;
  statusTone?: 'available' | 'upcoming' | 'neutral' | 'inactive';
  theme: ProjectTheme;
}

export type CategoryFilter = 'Alle' | 'Verktøy & Skole' | 'Hverdag & Fritid';

export const businessProjects: Project[] = [
  {
    id: 'nfc-review',
    theme: { accent: '#1a73e8', accentDark: '#8ab4f8', motif: 'nfc' },
    title: 'NFC Review',
    iconName: 'credit-card',
    section: 'business',
    category: 'Nettbutikk',
    tagline: 'Kontaktløse Google Review NFC-kort med 3M-bakside',
    description:
      'Flate, ferdigprogrammerte NFC-kort som festes rett ved kassen eller på disken. Kunden holder mobilen inntil kortet og kommer rett til bedriftens anmeldelsesside på Google.',
    detailedDescription:
      'Nettbutikk drevet av Aabakstudio Ungdomsbedrift (Org.nr: 938 823 014). Kortene leveres ferdig programmert mot bedriftens Google-profil, har ripebestandig overflate og kraftig 3M-monteringsfilm på baksiden. Engangskjøp uten abonnement eller månedlige gebyrer.',
    features: [
      'Flate NFC-kort med 3M-feste på baksiden',
      '349 kr (1 stk) · 990 kr (3-pk m/ fri frakt) · 1 490 kr (5-pk m/ fri frakt)',
      'Alle priser inkl. mva. og 0 kr i månedsgebyr',
    ],
    url: '/NfcReview/',
    ctaLabel: 'Åpne nettbutikken',
    isActive: true,
    statusBadge: 'Tilgjengelig nå · Aabakstudio UB',
    statusTone: 'available',
  },
  {
    id: 'smaksync',
    theme: { accent: '#047857', accentDark: '#6ee7b7', motif: 'menu' },
    title: 'SmakSync',
    iconName: 'utensils',
    section: 'business',
    category: 'Bedriftsløsning',
    tagline: 'Digitale menyer og NFC-bordkort for serveringssteder',
    description:
      'Kommende plattform for restauranter og kafeer med sanntids menystyring, allergenfiltrering og kontaktløse bordkort. Interaktiv demo og interesseliste er åpen.',
    detailedDescription:
      'SmakSync bygges for norske spisesteder som ønsker å oppdatere priser, utsolgte retter og allergener på sekunder uten nye trykkekostnader. Løsningen lanseres senere for bedrifter, men hele mobil- og kontrollpaneldemoen kan testes allerede nå.',
    features: [
      'Interaktiv live-demo for gjestemeny og kontrollpanel',
      'Støtte for 14 lovpålagte allergener og flere språk',
      'Lanseres senere for bedrifter (uforpliktende påmelding åpen)',
    ],
    url: '/SmakSync/',
    ctaLabel: 'Se live-demo',
    isActive: true,
    statusBadge: 'Kommer senere · Demo åpen',
    statusTone: 'upcoming',
  },
  {
    id: 'review-redirect',
    theme: { accent: '#4338ca', accentDark: '#a5b4fc', motif: 'redirect' },
    title: 'ReviewRedirect',
    iconName: 'routing',
    section: 'business',
    category: 'Bedriftsløsning',
    tagline: 'Skybasert ruting for NFC-kort og QR-lenker',
    description:
      'Rask viderekoblingstjeneste som kobler fysiske NFC-brikker mot riktig Google-profil eller landingsside uten å måtte omkode selve kortet.',
    detailedDescription:
      'Dedikert rutingstjeneste brukt i Aabak Studio-økosystemet for å sende kunder direkte videre til Google Reviews eller tilknyttede bedriftssider med minimal lastetid.',
    features: [
      'Lynrask omdirigering fra fysisk NFC-brikke til målside',
      'Sentral oppdatering av lenkemål ved behov',
      'Bygget for driftssikker bruk i butikk og servering',
    ],
    url: '/ReviewRedirect/',
    ctaLabel: 'Åpne tjeneste',
    isActive: true,
    statusBadge: 'Aktiv tjeneste',
    statusTone: 'neutral',
  },
];

export const privateProjects: Project[] = [
  {
    id: 'reiseregning',
    theme: { accent: '#be123c', accentDark: '#fda4af' },
    title: 'Reiseregning',
    iconName: 'plane',
    section: 'private',
    category: 'Verktøy',
    tagline: 'Beregning av reiseregninger etter statens satser',
    description:
      'Regn ut kjøring, diett og utlegg, og få en ferdig rapport i A4.',
    detailedDescription:
      'Praktisk verktøy som forenkler utfylling av reiseregninger med oppdaterte satser for kilometergodtgjørelse, diett og enkeltutlegg, ferdig oppsatt for eksport og utskrift.',
    features: [
      'Oppdaterte satser for kjøring og diett',
      'Automatisk summering av utlegg',
      'Utskriftsvennlig oppsett på én A4-side',
    ],
    url: '/reiseregning/',
    ctaLabel: 'Start en reiseregning',
    isActive: true,
  },
  {
    id: 'fakturalager',
    theme: { accent: '#0f766e', accentDark: '#5eead4' },
    title: 'Fakturalager',
    iconName: 'receipt',
    section: 'private',
    category: 'Verktøy',
    tagline: 'Lag en ryddig faktura for småjobber og last den ned som PDF',
    description:
      'Faktura for plenklipping, barnevakt og andre småjobber, ferdig som PDF.',
    detailedDescription:
      'Fyll ut deg selv, kunden og hva du har gjort, og se fakturaen bli til mens du skriver. Summen regnes ut automatisk, og kontonummeret sjekkes. Ingen innlogging, og ingenting sendes noe sted – alt lagres bare i nettleseren.',
    features: [
      'Forhåndsvisning som oppdateres mens du skriver',
      'Ekte PDF-nedlasting i A4',
      'Org.nr. og MVA for enkeltpersonforetak',
      'Hjelpeside om faktura og skatt for småjobber',
    ],
    url: '/Fakturalager/',
    ctaLabel: 'Lag en faktura',
    isActive: true,
  },
  {
    id: 'skolekalkulator',
    theme: { accent: '#2438d6', accentDark: '#a5b4fc' },
    title: 'Skolekalkulator',
    iconName: 'calculator',
    section: 'private',
    category: 'Skole & Utdanning',
    tagline: 'Oversiktlig kalkulator for skole og hverdagsmatte',
    description:
      '112 kalkulatorer som viser utregningen steg for steg.',
    detailedDescription:
      'Utviklet for elever som trenger raske og oversiktlige beregninger i nettleseren, med formelstøtte, regnehistorikk og tastaturnavigasjon uten forstyrrende elementer.',
    features: [
      'Grunnleggende og utvidede regneoperasjoner',
      'Oversiktlig beregningshistorikk',
      'Rask bruk med tastatur',
    ],
    url: '/KomplettKalk/',
    ctaLabel: 'Regn ut noe',
    isActive: true,
  },
  {
    id: 'oppskriftslista',
    theme: { accent: '#b45309', accentDark: '#fcd34d' },
    title: 'Oppskriftslista',
    iconName: 'book-open',
    section: 'private',
    category: 'Hverdag & Fritid',
    tagline: 'Digital samling av egne matoppskrifter',
    description:
      'Samle dine egne oppskrifter og søk i dem.',
    detailedDescription:
      'En ryddig digital kokebok laget for å ha favorittoppskrifter lett tilgjengelig på mobilen eller PC-en under matlaging, med ingrediensoversikt og porsjonsjustering.',
    features: [
      'Reklamefri lesevisning på kjøkkenet',
      'Ingrediensliste med porsjonsjustering',
      'Enkel kategorisering og raskt søk',
    ],
    url: '/OppskriftsLista/',
    ctaLabel: 'Åpne oppskriftene',
    isActive: true,
  },
  {
    id: 'railsync',
    theme: { accent: '#0f766e', accentDark: '#5eead4' },
    title: 'RailSync',
    iconName: 'train',
    section: 'private',
    category: 'Hverdag & Fritid',
    tagline: 'Togoversikt, reiseplanlegging og ruter',
    description:
      'Planlegg interrail sammen: rute, togtider, budsjett og pakkeliste.',
    detailedDescription:
      'Et eget prosjekt for å samle reiseetapper, togforbindelser og ruteoversikt i et oversiktlig grensesnitt.',
    features: [
      'Strukturert oversikt over etapper og tider',
      'Rask navigasjon mellom reisestrekninger',
      'Tilpasset både mobil og PC',
    ],
    url: '/RailSync/',
    ctaLabel: 'Planlegg en tur',
    isActive: true,
  },
  {
    id: 'dagens',
    theme: { accent: '#b4430d', accentDark: '#fdba74' },
    title: 'Dagens',
    iconName: 'list-checks',
    section: 'private',
    category: 'Hverdag & Fritid',
    tagline: 'Alle dagens nettspill samlet på ett sted',
    description:
      'Krillion, Wordle og 15 andre daglige spill i én liste.',
    detailedDescription:
      'Samleside for de daglige nettspillene mange ungdommer spiller. Hvert spill åpnes på sin egen side, og hakene for «gjort i dag» nullstilles ved midnatt. Ingen innlogging – alt lagres i nettleseren.',
    features: [
      '17 spill i fire grupper: quiz, ord og tall, geografi, film og musikk',
      'Haker for gjort i dag som nullstilles ved midnatt',
      'Skjul spill du ikke spiller',
    ],
    url: '/Dagens/',
    ctaLabel: 'Se dagens spill',
    isActive: true,
  },
  {
    id: 'reisesirkel',
    theme: { accent: '#1d4ed8', accentDark: '#93c5fd' },
    title: 'Reisesirkel',
    iconName: 'map-pin',
    section: 'private',
    category: 'Hverdag & Fritid',
    tagline: 'Buss og tog i Hamar-området, rett på kartet',
    description:
      'Se når du må gå for å rekke bussen eller toget i Hamar-området.',
    detailedDescription:
      'Kollektivkart for Hamar, Stange, Løten og Ringsaker. I stedet for å søke opp holdeplasser drar du to sirkler på kartet og gjør dem større eller mindre. Avgangene hentes fra Entur og viser forsinkelser og innstillinger. Ingen innlogging – lagrede reiser blir i nettleseren.',
    features: [
      'To sirkler for fra og til, som du drar og endrer størrelse på',
      'Neste avganger med forsinkelser fra Entur',
      'Lagre reiser du tar ofte, og bytt med ett trykk',
      'Liste som dras opp med tommelen på mobil',
    ],
    url: '/Reisesirkel/',
    ctaLabel: 'Åpne kartet',
    isActive: true,
  },
  {
    id: 'linkswitcher',
    theme: { accent: '#8f5300', accentDark: '#e8aa52' },
    title: 'LinkSwitcher',
    iconName: 'routing',
    section: 'private',
    category: 'Verktøy',
    tagline: 'Faste lenker for NFC-kort og QR-koder',
    description:
      'Faste lenker til NFC-kort og QR-koder. Bytt hvor de peker når du vil.',
    detailedDescription:
      'Lenken som er trykket eller lagt på brikken, endres aldri, men du kan når som helst bytte hvor den sender folk. Koden er åpen (MIT), og du setter opp din egen utgave med GitHub og Supabase.',
    features: [
      'Kontrollpanel for å lage og endre lenker',
      'QR-koder som PNG og SVG',
      'Teller klikk og virker selv om databasen er nede',
      'Norsk og engelsk',
    ],
    url: 'https://github.com/LeonAabk/LinkSwitcher',
    ctaLabel: 'Se koden på GitHub',
    isActive: true,
  },
];

export const projects: Project[] = [...businessProjects, ...privateProjects];

/** CSS-variabler for prosjektets tema (brukes med klassen «themed»). */
export function themeStyle(project: Project): Record<string, string> {
  return { '--accent-l': project.theme.accent, '--accent-d': project.theme.accentDark };
}
