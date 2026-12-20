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

export type Motif = 'rails' | 'grid' | 'route' | 'spice' | 'network' | 'menu' | 'redirect' | 'nfc' | 'checks' | 'invoice' | 'circles';

/** Prosjektets egen fargetone: accent i lys modus, accentDark i mørk modus. */
export interface ProjectTheme {
  accent: string;
  accentDark: string;
  motif: Motif;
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
    theme: { accent: '#be123c', accentDark: '#fda4af', motif: 'route' },
    title: 'Reiseregning',
    iconName: 'plane',
    section: 'private',
    category: 'Verktøy',
    tagline: 'Beregning av reiseregninger etter statens satser',
    description:
      'Fyll ut og beregn kjøregodtgjørelse, diett og utlegg raskt med utskriftsklar A4-rapport.',
    detailedDescription:
      'Praktisk verktøy som forenkler utfylling av reiseregninger med oppdaterte satser for kilometergodtgjørelse, diett og enkeltutlegg, ferdig oppsatt for eksport og utskrift.',
    features: [
      'Oppdaterte satser for kjøring og diett',
      'Automatisk summering av utlegg',
      'Utskriftsvennlig oppsett på én A4-side',
    ],
    url: '/reiseregning/',
    isActive: true,
  },
  {
    id: 'fakturalager',
    theme: { accent: '#0f766e', accentDark: '#4fb3a8', motif: 'invoice' },
    title: 'Fakturalager',
    iconName: 'receipt',
    section: 'private',
    category: 'Verktøy',
    tagline: 'Lag en ryddig faktura for småjobber og last den ned som PDF',
    description:
      'Gratis faktura for plenklipping, snømåking, barnevakt og små enkeltpersonforetak. Ferdig PDF i A4 på et par minutter.',
    detailedDescription:
      'Fyll ut deg selv, kunden og hva du har gjort, og se fakturaen bli til mens du skriver. Summen regnes ut automatisk, og kontonummeret sjekkes. Ingen innlogging, og ingenting sendes noe sted – alt lagres bare i nettleseren.',
    features: [
      'Forhåndsvisning som oppdateres mens du skriver',
      'Ekte PDF-nedlasting i A4',
      'Org.nr. og MVA for enkeltpersonforetak',
      'Hjelpeside om faktura og skatt for småjobber',
    ],
    url: '/Fakturalager/',
    isActive: true,
  },
  {
    id: 'skolekalkulator',
    theme: { accent: '#2563eb', accentDark: '#93c5fd', motif: 'grid' },
    title: 'Skolekalkulator',
    iconName: 'calculator',
    section: 'private',
    category: 'Skole & Utdanning',
    tagline: 'Oversiktlig kalkulator for skole og hverdagsmatte',
    description:
      'Verktøy for raske utregninger, formler og beregninger tilpasset skolearbeid.',
    detailedDescription:
      'Utviklet for elever som trenger raske og oversiktlige beregninger i nettleseren, med formelstøtte, regnehistorikk og tastaturnavigasjon uten forstyrrende elementer.',
    features: [
      'Grunnleggende og utvidede regneoperasjoner',
      'Oversiktlig beregningshistorikk',
      'Rask bruk med tastatur',
    ],
    url: '/KomplettKalk/',
    isActive: true,
  },
  {
    id: 'oppskriftslista',
    theme: { accent: '#c2410c', accentDark: '#fdba74', motif: 'spice' },
    title: 'Oppskriftslista',
    iconName: 'book-open',
    section: 'private',
    category: 'Hverdag & Fritid',
    tagline: 'Digital samling av egne matoppskrifter',
    description:
      'Samle, kategoriser og søk i egne oppskrifter på ett sted – helt uten reklame.',
    detailedDescription:
      'En ryddig digital kokebok laget for å ha favorittoppskrifter lett tilgjengelig på mobilen eller PC-en under matlaging, med ingrediensoversikt og porsjonsjustering.',
    features: [
      'Reklamefri lesevisning på kjøkkenet',
      'Ingrediensliste med porsjonsjustering',
      'Enkel kategorisering og raskt søk',
    ],
    url: '/OppskriftsLista/',
    isActive: true,
  },
  {
    id: 'railsync',
    theme: { accent: '#0f766e', accentDark: '#5eead4', motif: 'rails' },
    title: 'RailSync',
    iconName: 'train',
    section: 'private',
    category: 'Hverdag & Fritid',
    tagline: 'Togoversikt, reiseplanlegging og ruter',
    description:
      'Webapplikasjon for oversikt over togruter, etapper og reiseplanlegging.',
    detailedDescription:
      'Et eget prosjekt for å samle reiseetapper, togforbindelser og ruteoversikt i et oversiktlig grensesnitt.',
    features: [
      'Strukturert oversikt over etapper og tider',
      'Rask navigasjon mellom reisestrekninger',
      'Tilpasset både mobil og PC',
    ],
    url: '/RailSync/',
    isActive: true,
  },
  {
    id: 'dagens',
    theme: { accent: '#b45309', accentDark: '#f59e4b', motif: 'checks' },
    title: 'Dagens',
    iconName: 'list-checks',
    section: 'private',
    category: 'Hverdag & Fritid',
    tagline: 'Alle dagens nettspill samlet på ett sted',
    description:
      'Krillion, Russillion, Wordle og flere daglige spill i én liste. Huk av det du har spilt i dag.',
    detailedDescription:
      'Samleside for de daglige nettspillene mange ungdommer spiller. Hvert spill åpnes på sin egen side, og hakene for «gjort i dag» nullstilles ved midnatt. Ingen innlogging – alt lagres i nettleseren.',
    features: [
      '17 spill i fire grupper: quiz, ord og tall, geografi, film og musikk',
      'Haker for gjort i dag som nullstilles ved midnatt',
      'Skjul spill du ikke spiller',
    ],
    url: '/Dagens/',
    isActive: true,
  },
  {
    id: 'reisesirkel',
    theme: { accent: '#0369a1', accentDark: '#7dd3fc', motif: 'circles' },
    title: 'Reisesirkel',
    iconName: 'map-pin',
    section: 'private',
    category: 'Hverdag & Fritid',
    tagline: 'Buss og tog i Hamar-området, rett på kartet',
    description:
      'Dra en sirkel der du er og en der du skal, og se de neste buss- og togavgangene mellom dem.',
    detailedDescription:
      'Kollektivkart for Hamar, Stange, Løten og Ringsaker. I stedet for å søke opp holdeplasser drar du to sirkler på kartet og gjør dem større eller mindre. Avgangene hentes fra Entur og viser forsinkelser og innstillinger. Ingen innlogging – lagrede reiser blir i nettleseren.',
    features: [
      'To sirkler for fra og til, som du drar og endrer størrelse på',
      'Neste avganger med forsinkelser fra Entur',
      'Lagre reiser du tar ofte, og bytt med ett trykk',
      'Liste som dras opp med tommelen på mobil',
    ],
    url: '/Reisesirkel/',
    isActive: true,
  },
  {
    id: 'koble',
    theme: { accent: '#6d28d9', accentDark: '#c4b5fd', motif: 'network' },
    title: 'Koble',
    iconName: 'briefcase',
    section: 'private',
    category: 'Hverdag & Fritid',
    tagline: 'Plattform for å koble ungdom med småjobber',
    description:
      'Konsept og nettside for å gjøre det enklere for ungdom å finne deltids- og småjobber lokalt.',
    detailedDescription:
      'Møteplass laget for å senke terskelen mellom ungdom som ønsker arbeidserfaring og lokale oppdragsgivere. Prosjektet er satt på pause og er ikke aktivt for øyeblikket.',
    features: [
      'Tilpasset ungdom under 18 år',
      'Enkel kontakt mellom oppdragsgiver og arbeidssøker',
      'Oversiktlig oppdragsvisning',
    ],
    url: '/Koble/',
    isActive: false,
    statusBadge: 'Satt på pause',
    statusTone: 'inactive',
  },
];

export const projects: Project[] = [...businessProjects, ...privateProjects];

/** CSS-variabler for prosjektets tema (brukes med klassen «themed»). */
export function themeStyle(project: Project): Record<string, string> {
  return { '--accent-l': project.theme.accent, '--accent-d': project.theme.accentDark };
}
