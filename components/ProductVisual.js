// Illustrated product packaging drawn in SVG (no image files needed).
// shape: "dropper" | "pump" | "jar" | "tube"

function Label({ x, y, w, h, accent, label }) {
  const cx = x + w / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="5" fill="#fff" opacity="0.92" />
      <text x={cx} y={y + h * 0.36} textAnchor="middle" fontSize="6.5" fontWeight="700" letterSpacing="1.6" fill={accent}>
        VELORA
      </text>
      <rect x={cx - 10} y={y + h * 0.48} width="20" height="1" fill={accent} opacity="0.35" />
      <text x={cx} y={y + h * 0.74} textAnchor="middle" fontSize="5" fontWeight="600" letterSpacing="0.6" fill={accent}>
        {label}
      </text>
    </g>
  );
}

function Shine({ x, y, h }) {
  return <rect x={x} y={y} width="5" height={h} rx="2.5" fill="#fff" opacity="0.38" />;
}

export default function ProductVisual({ product, className = "", style }) {
  const { shape, color, accent, label, name } = product;

  return (
    <svg
      viewBox="0 0 120 160"
      className={className}
      style={{ aspectRatio: "3 / 4", fontFamily: "inherit", ...style }}
      role="img"
      aria-label={name}
    >
      <ellipse cx="60" cy="154" rx="38" ry="4.5" fill="#2a211d" opacity="0.08" />

      {shape === "dropper" && (
        <g>
          <rect x="49" y="4" width="22" height="32" rx="11" fill={accent} />
          <rect x="43" y="32" width="34" height="16" rx="3" fill="#d8b98c" />
          <rect x="43" y="32" width="34" height="4" rx="2" fill="#fff" opacity="0.3" />
          <rect x="28" y="46" width="64" height="106" rx="16" fill={color} />
          <Shine x={36} y={56} h={82} />
          <Label x={42} y={84} w={40} h={40} accent={accent} label={label} />
        </g>
      )}

      {shape === "pump" && (
        <g>
          <rect x="62" y="8" width="30" height="7" rx="3.5" fill={accent} />
          <rect x="48" y="6" width="24" height="16" rx="5" fill={accent} />
          <rect x="56" y="20" width="8" height="14" fill={accent} opacity="0.85" />
          <rect x="43" y="32" width="34" height="14" rx="3" fill={accent} />
          <rect x="26" y="44" width="68" height="108" rx="14" fill={color} />
          <Shine x={34} y={54} h={84} />
          <Label x={41} y={82} w={42} h={40} accent={accent} label={label} />
        </g>
      )}

      {shape === "jar" && (
        <g>
          <rect x="16" y="62" width="88" height="24" rx="8" fill={accent} />
          <rect x="16" y="62" width="88" height="6" rx="3" fill="#fff" opacity="0.18" />
          <rect x="19" y="82" width="82" height="70" rx="18" fill={color} />
          <Shine x={27} y={92} h={48} />
          <Label x={35} y={98} w={52} h={36} accent={accent} label={label} />
        </g>
      )}

      {shape === "tube" && (
        <g>
          <rect x="32" y="8" width="56" height="10" rx="2" fill={color} />
          <rect x="32" y="8" width="56" height="10" rx="2" fill={accent} opacity="0.18" />
          <path d="M34 16 H86 L79 124 H41 Z" fill={color} />
          <path d="M40 22 L44 22 L46 116 L43 116 Z" fill="#fff" opacity="0.35" />
          <rect x="38" y="122" width="44" height="30" rx="6" fill={accent} />
          <Label x={44} y={48} w={32} h={44} accent={accent} label={label} />
        </g>
      )}
    </svg>
  );
}
