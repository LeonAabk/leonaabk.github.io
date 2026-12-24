import { Motif } from '../data/projects';

// Små, dempede mønstre øverst på bedriftskortene. Tegnes med currentColor,
// så fargen kommer fra prosjektets tema (--accent).
export function ThemeMotif({ motif }: { motif: Motif }) {
  const common = {
    className: 'theme-motif',
    viewBox: '0 0 200 80',
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: false,
    preserveAspectRatio: 'xMaxYMid meet',
  };

  switch (motif) {
    case 'menu':
      return (
        <svg {...common} strokeWidth={1.4}>
          {[18, 38, 58].map((y, i) => (
            <g key={i}>
              <path d={`M100 ${y} H${132 + (i % 2) * 10}`} strokeWidth={2} />
              <path d={`M${140 + (i % 2) * 10} ${y} H182`} strokeDasharray="1 5" />
              <path d={`M188 ${y} H198`} strokeWidth={2} />
            </g>
          ))}
        </svg>
      );
    case 'redirect':
      return (
        <svg {...common} strokeWidth={1.6}>
          <path d="M90 42 H134 C 154 42, 158 20, 178 20 H190" />
          <path d="M134 42 C 154 42, 158 62, 178 62 H190" />
          <path d="M184 14 L191 20 L184 26 M184 56 L191 62 L184 68" />
          <circle cx="90" cy="42" r="4" />
        </svg>
      );
    case 'nfc':
      return (
        <svg {...common} strokeWidth={1.6}>
          {[10, 20, 30, 40].map((r, i) => (
            <path key={i} d={`M${170 - r * 0.2} ${40 - r} A ${r} ${r} 0 0 1 ${170 - r * 0.2} ${40 + r}`} />
          ))}
          <rect x="122" y="26" width="20" height="28" rx="4" />
        </svg>
      );
  }
}
