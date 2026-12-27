export function SantaHat({ style }) {
  return (
    <svg
      width="32"
      height="26"
      viewBox="0 0 64 52"
      style={{ position: 'absolute', pointerEvents: 'none', ...style }}
      aria-hidden="true"
    >
      <path d="M8 38 C12 10, 42 4, 56 26 C44 26, 30 30, 8 38 Z" fill="#dc2626" />
      <path d="M48 22 C54 20, 58 26, 56 32" stroke="#dc2626" strokeWidth="6" fill="none" strokeLinecap="round" />
      <circle cx="56" cy="34" r="6" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
      <rect x="4" y="34" width="44" height="11" rx="5.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
    </svg>
  );
}

export function RedBow({ style }) {
  return (
    <svg
      width="26"
      height="22"
      viewBox="0 0 48 40"
      style={{ position: 'absolute', pointerEvents: 'none', ...style }}
      aria-hidden="true"
    >
      <path d="M24 18 C14 4, 4 10, 10 22 C14 26, 20 22, 24 18 Z" fill="#dc2626" />
      <path d="M24 18 C34 4, 44 10, 38 22 C34 26, 28 22, 24 18 Z" fill="#b91c1c" />
      <path d="M20 21 L12 36 L18 33 L22 38 L24 22 Z" fill="#dc2626" />
      <path d="M28 21 L36 36 L30 33 L26 38 L24 22 Z" fill="#b91c1c" />
      <circle cx="24" cy="18" r="5" fill="#991b1b" />
    </svg>
  );
}

export function HollyCorner({ style }) {
  return (
    <svg
      width="26"
      height="24"
      viewBox="0 0 40 36"
      style={{ position: 'absolute', pointerEvents: 'none', ...style }}
      aria-hidden="true"
    >
      <path d="M20 18 C10 10, 2 14, 6 24 C12 24, 16 22, 20 18 Z" fill="#166534" />
      <path d="M20 18 C22 6, 34 4, 36 16 C30 18, 26 20, 20 18 Z" fill="#15803d" />
      <circle cx="18" cy="20" r="3.2" fill="#dc2626" />
      <circle cx="23" cy="22" r="3.2" fill="#b91c1c" />
      <circle cx="21" cy="17" r="3" fill="#ef4444" />
    </svg>
  );
}

export function TopGarland() {
  const bulbs = [
    { x: 40, y: 20, c: '#facc15' },
    { x: 95, y: 26, c: '#ef4444' },
    { x: 150, y: 18, c: '#22c55e' },
    { x: 215, y: 26, c: '#facc15' },
    { x: 280, y: 18, c: '#ef4444' },
    { x: 350, y: 26, c: '#22c55e' },
    { x: 690, y: 26, c: '#facc15' },
    { x: 755, y: 18, c: '#ef4444' },
    { x: 820, y: 26, c: '#22c55e' },
    { x: 885, y: 18, c: '#facc15' },
    { x: 950, y: 26, c: '#ef4444' },
    { x: 1005, y: 20, c: '#22c55e' },
  ];

  return (
    <div style={{ position: 'relative', width: '100%', height: 68, overflow: 'hidden', pointerEvents: 'none' }} aria-hidden="true">
      <svg viewBox="0 0 1050 70" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
        {/* Left & Right String-Light Wires */}
        <path d="M0 6 Q110 38 220 10 Q320 38 420 12" stroke="#334155" strokeWidth="2" fill="none" />
        <path d="M630 12 Q730 38 830 10 Q940 38 1050 6" stroke="#334155" strokeWidth="2" fill="none" />

        {/* Glowing Bulbs */}
        {bulbs.map((b, i) => (
          <g key={i}>
            <circle cx={b.x} cy={b.y} r="7" fill={b.c} opacity="0.28" />
            <circle cx={b.x} cy={b.y} r="3.6" fill={b.c} />
          </g>
        ))}

        {/* Hanging Ornaments (Left) */}
        <line x1="125" y1="18" x2="125" y2="42" stroke="#b45309" strokeWidth="1.2" />
        <circle cx="125" cy="48" r="9" fill="#dc2626" />
        <line x1="185" y1="18" x2="185" y2="40" stroke="#b45309" strokeWidth="1.2" />
        <circle cx="185" cy="46" r="8" fill="#166534" />
        <line x1="250" y1="18" x2="250" y2="42" stroke="#b45309" strokeWidth="1.2" />
        <circle cx="250" cy="48" r="8.5" fill="#eab308" />

        {/* Hanging Ornaments (Right) */}
        <line x1="790" y1="18" x2="790" y2="42" stroke="#b45309" strokeWidth="1.2" />
        <circle cx="790" cy="48" r="8.5" fill="#eab308" />
        <line x1="855" y1="18" x2="855" y2="40" stroke="#b45309" strokeWidth="1.2" />
        <circle cx="855" cy="46" r="8" fill="#dc2626" />
        <line x1="920" y1="18" x2="920" y2="42" stroke="#b45309" strokeWidth="1.2" />
        <circle cx="920" cy="48" r="9" fill="#166534" />

        {/* Center Pine Garland Swag */}
        <path d="M360 0 Q525 36 690 0" stroke="#14532d" strokeWidth="22" strokeLinecap="round" fill="none" />
        <path d="M375 2 Q525 32 675 2" stroke="#166534" strokeWidth="12" strokeLinecap="round" fill="none" />
        {/* Berries on Garland */}
        <circle cx="445" cy="14" r="3.5" fill="#dc2626" />
        <circle cx="452" cy="18" r="3" fill="#b91c1c" />
        <circle cx="595" cy="14" r="3.5" fill="#dc2626" />
        <circle cx="602" cy="18" r="3" fill="#b91c1c" />
      </svg>

      {/* Center Red Bow + Merry Christmas */}
      <RedBow style={{ top: 2, left: '50%', transform: 'translateX(-50%) scale(1.2)' }} />
      <div
        style={{
          position: 'absolute',
          top: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          fontWeight: 800,
          fontSize: 16,
          color: '#b91c1c',
          whiteSpace: 'nowrap',
          textShadow: '0 1px 0 #fff',
        }}
      >
        🔔 Merry Christmas! ✨
      </div>
    </div>
  );
}