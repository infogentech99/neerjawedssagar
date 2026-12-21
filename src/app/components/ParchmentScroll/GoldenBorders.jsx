export const SCROLL_DIMENSIONS = {
  viewBoxMinY: 0,
  viewBoxWidth: 800,
  viewBoxHeight: 1240,
  rollerTravelY: 560,
  topRollerCenterY: 60,
  bottomRollerCenterY: 1180,
};

export const ANIMATION_DEFAULTS = {
  duration: 2.2,
  delay: 0.25,
  easing: 'cubic-bezier(0.22, 0.92, 0.34, 1)',
  initialMode: 'animate',
};

export const SCROLL_PALETTE = {
  parchment: {
    centerLight: '#fff',
    midWarm: '#f6eeda',
    edgeTan: '#f6eeda',
    outerAged: '#f6eeda',
    deckledBorder: '#f6eeda',
    rollerShadow: '#f6eeda',
  },
  gold: {
    dark: '#6c3e09',
    bronze: '#9e6416',
    mid: '#d59d34',
    bright: '#f7d674',
    highlight: '#fff3ba',
  },
};

export const BORDER_CONFIG = {
  outer: { x: 146, y: 125, width: 508, height: 990, strokeWidth: 1.6 },
  inner: { x: 156, y: 135, width: 488, height: 970, strokeWidth: 1.2 },
  centerGapHalfWidth: 74,
  showTopFlourish: true,
  showBottomFlourish: true,
  showTopLeftCorner: true,
  showTopRightCorner: true,
  showBottomLeftCorner: true,
  showBottomRightCorner: true,
};

function CenterFlourish({ strokeGradId, fillGradId, className }) {
  return (
    <g className={className}>
      <path
        d="M 0 -20 L 5 -8 L 0 2 L -5 -8 Z"
        fill={`url(#${fillGradId})`}
        stroke={`url(#${strokeGradId})`}
        strokeWidth="0.9"
      />
      <path
        d="M 0 2 C 3 18, 8 34, 0 58 C -8 34, -3 18, 0 2 Z"
        fill={`url(#${fillGradId})`}
        stroke={`url(#${strokeGradId})`}
        strokeWidth="1"
      />
      <path
        d="M 0 60 L 6 70 L 0 82 L -6 70 Z"
        fill={`url(#${fillGradId})`}
        stroke={`url(#${strokeGradId})`}
        strokeWidth="0.8"
      />
      {[-1, 1].map((dir) => (
        <g key={dir} transform={`scale(${dir}, 1)`}>
          <path
            d="M 4 8 C 14 -6, 30 -6, 34 6 C 37 16, 26 24, 18 19 C 12 15, 14 7, 21 8"
            fill="none"
            stroke={`url(#${strokeGradId})`}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M 30 0 C 44 -4, 58 -2, 74 0"
            fill="none"
            stroke={`url(#${strokeGradId})`}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M 8 16 C 18 22, 24 38, 16 46 C 10 52, 4 46, 8 40 C 11 36, 16 39, 14 43"
            fill="none"
            stroke={`url(#${strokeGradId})`}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M 38 6 C 50 10, 62 12, 74 10"
            fill="none"
            stroke={`url(#${strokeGradId})`}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M 46 8 C 52 16, 46 24, 39 21 C 35 19, 37 14, 41 15"
            fill="none"
            stroke={`url(#${strokeGradId})`}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M 10 0 C 14 -12, 22 -14, 24 -8 C 25 -4, 20 -2, 18 -5"
            fill="none"
            stroke={`url(#${strokeGradId})`}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
}

function CornerFlourish({ strokeGradId, fillGradId, className }) {
  return (
    <g className={className}>
      <path
        d="M -4 4 C -14 14, -22 22, -32 32 C -20 28, -12 20, -4 4 Z"
        fill={`url(#${fillGradId})`}
        stroke={`url(#${strokeGradId})`}
        strokeWidth="0.9"
      />
      <path
        d="M -10 10 C -22 10, -32 16, -34 24 C -26 20, -18 14, -10 10 Z"
        fill="none"
        stroke={`url(#${strokeGradId})`}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M -10 10 C -10 22, -16 32, -24 34 C -20 26, -14 18, -10 10 Z"
        fill="none"
        stroke={`url(#${strokeGradId})`}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M -2 2 C -18 2, -40 4, -56 10 C -66 14, -68 24, -58 26 C -50 28, -48 20, -54 18"
        fill="none"
        stroke={`url(#${strokeGradId})`}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M -2 2 C -2 18, -4 40, -10 56 C -14 66, -24 68, -26 58 C -28 50, -20 48, -18 54"
        fill="none"
        stroke={`url(#${strokeGradId})`}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M -28 28 C -36 36, -42 36, -42 29 C -42 25, -36 25, -36 30"
        fill="none"
        stroke={`url(#${strokeGradId})`}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="-8" cy="8" r="2.2" fill={`url(#${fillGradId})`} />
    </g>
  );
}

export default function GoldenBorders({
  config,
  goldPalette,
  idPrefix,
}) {
  const strokeGradId = `${idPrefix}-gold-border-stroke`;
  const fillGradId = `${idPrefix}-gold-border-fill`;

  const { outer, inner, centerGapHalfWidth } = config;
  const ox1 = outer.x;
  const oy1 = outer.y;
  const ox2 = outer.x + outer.width;
  const oy2 = outer.y + outer.height;

  const ix1 = inner.x;
  const iy1 = inner.y;
  const ix2 = inner.x + inner.width;
  const iy2 = inner.y + inner.height;

  const cx = outer.x + outer.width / 2;
  const gapLeft = cx - centerGapHalfWidth;
  const gapRight = cx + centerGapHalfWidth;

  const outerFramePath = `
    M ${gapLeft} ${oy1} L ${ox1} ${oy1} L ${ox1} ${oy2} L ${gapLeft} ${oy2}
    M ${gapRight} ${oy1} L ${ox2} ${oy1} L ${ox2} ${oy2} L ${gapRight} ${oy2}
  `;

  const innerFramePath = `
    M ${gapLeft} ${iy1} L ${ix1} ${iy1} L ${ix1} ${iy2} L ${gapLeft} ${iy2}
    M ${gapRight} ${iy1} L ${ix2} ${iy1} L ${ix2} ${iy2} L ${gapRight} ${iy2}
  `;

  const centerFlourishes = [
    { key: 'top', enabled: config.showTopFlourish, transform: `translate(${cx}, ${oy1})` },
    {
      key: 'bottom',
      enabled: config.showBottomFlourish,
      transform: `translate(${cx}, ${oy2}) rotate(180)`,
    },
  ];

  const cornerFlourishes = [
    {
      key: 'top-left',
      enabled: config.showTopLeftCorner,
      transform: `translate(${ox1}, ${oy1}) scale(-1.12, 1.12)`,
    },
    {
      key: 'top-right',
      enabled: config.showTopRightCorner,
      transform: `translate(${ox2}, ${oy1}) scale(1.12)`,
    },
    {
      key: 'bottom-left',
      enabled: config.showBottomLeftCorner,
      transform: `translate(${ox1}, ${oy2}) scale(-1.12, -1.12)`,
    },
    {
      key: 'bottom-right',
      enabled: config.showBottomRightCorner,
      transform: `translate(${ox2}, ${oy2}) scale(1.12, -1.12)`,
    },
  ];

  return (
    <g>
      <defs>
        <linearGradient id={strokeGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={goldPalette.bronze} />
          <stop offset="28%" stopColor={goldPalette.bright} />
          <stop offset="52%" stopColor={goldPalette.mid} />
          <stop offset="76%" stopColor={goldPalette.bright} />
          <stop offset="100%" stopColor={goldPalette.bronze} />
        </linearGradient>

        <linearGradient id={fillGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={goldPalette.highlight} />
          <stop offset="45%" stopColor={goldPalette.mid} />
          <stop offset="100%" stopColor={goldPalette.dark} />
        </linearGradient>
      </defs>

      <path
        d={outerFramePath}
        fill="none"
        stroke={`url(#${strokeGradId})`}
        strokeWidth={outer.strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d={innerFramePath}
        fill="none"
        stroke={`url(#${strokeGradId})`}
        strokeWidth={inner.strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
        opacity="0.88"
      />

      {centerFlourishes
        .filter((flourish) => flourish.enabled)
        .map(({ key, transform }) => (
          <g key={key} transform={transform}>
            <CenterFlourish
              strokeGradId={strokeGradId}
              fillGradId={fillGradId}
              className="flourish-crest"
            />
          </g>
        ))}

      {cornerFlourishes
        .filter((flourish) => flourish.enabled)
        .map(({ key, transform }) => (
          <g key={key} transform={transform}>
            <CornerFlourish
              strokeGradId={strokeGradId}
              fillGradId={fillGradId}
              className="flourish-corner"
            />
          </g>
        ))}
    </g>
  );
}

export function GoldenHandle({
  x,
  y,
  side,
  idPrefix,
}) {
  const metalVertId = `${idPrefix}-handle-vert`;
  const bulbGradId = `${idPrefix}-handle-bulb`;
  const rimGradId = `${idPrefix}-handle-rim`;
  const transform =
    side === 'right'
      ? `translate(${x}, ${y}) scale(-1, 1)`
      : `translate(${x}, ${y})`;

  return (
    <g transform={transform}>
      <rect x="-4" y="-36" width="6" height="72" rx="2" fill="#3a1e04" opacity="0.85" />
      <rect
        x="-10"
        y="-39"
        width="7"
        height="78"
        rx="3.5"
        fill={`url(#${metalVertId})`}
        stroke="#5a3106"
        strokeWidth="0.7"
      />
      <rect
        x="-21"
        y="-36"
        width="12"
        height="72"
        rx="6"
        fill={`url(#${metalVertId})`}
        stroke="#5e3408"
        strokeWidth="0.8"
      />
      <rect x="-18" y="-22" width="4" height="16" rx="2" fill="#fff7cc" opacity="0.7" />
      <path
        d="M -21 -16 C -26 -14, -30 -14, -34 -18 L -34 18 C -30 14, -26 14, -21 16 Z"
        fill={`url(#${metalVertId})`}
        stroke="#5c3207"
        strokeWidth="0.7"
      />
      <rect x="-29" y="-15" width="3.5" height="30" rx="1.5" fill="#4f2905" opacity="0.7" />
      <ellipse
        cx="-35"
        cy="0"
        rx="4"
        ry="21"
        fill={`url(#${rimGradId})`}
        stroke="#5e3307"
        strokeWidth="0.7"
      />
      <path
        d="M -37 -21 C -45 -27, -56 -22, -57 -8 L -57 8 C -56 22, -45 27, -37 21 Z"
        fill={`url(#${bulbGradId})`}
        stroke="#5a3006"
        strokeWidth="0.8"
      />
      <path
        d="M -46 -22 C -48 -10, -48 10, -46 22"
        fill="none"
        stroke="#784208"
        strokeWidth="1.2"
        opacity="0.55"
      />
      <path
        d="M -43 -18 C -44 -8, -44 4, -43 12"
        fill="none"
        stroke="#fff7ca"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.65"
      />
      <ellipse
        cx="-58"
        cy="0"
        rx="3.2"
        ry="13"
        fill={`url(#${rimGradId})`}
        stroke="#5c3207"
        strokeWidth="0.6"
      />
      <path
        d="M -59 -10 C -64 -9, -69 -4, -73 0 C -69 4, -64 9, -59 10 Z"
        fill={`url(#${bulbGradId})`}
        stroke="#5c3207"
        strokeWidth="0.7"
      />
      <path
        d="M -60 -5 C -64 -4, -67 -2, -70 -1"
        fill="none"
        stroke="#fff9d6"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.8"
      />
    </g>
  );
}

export function GoldenHandlesDefs({ goldPalette, idPrefix }) {
  const metalVertId = `${idPrefix}-handle-vert`;
  const bulbGradId = `${idPrefix}-handle-bulb`;
  const rimGradId = `${idPrefix}-handle-rim`;

  return (
    <defs>
      <linearGradient id={metalVertId} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={goldPalette.dark} />
        <stop offset="16%" stopColor={goldPalette.mid} />
        <stop offset="32%" stopColor={goldPalette.highlight} />
        <stop offset="48%" stopColor={goldPalette.bright} />
        <stop offset="72%" stopColor={goldPalette.bronze} />
        <stop offset="90%" stopColor={goldPalette.dark} />
        <stop offset="100%" stopColor="#3c1f03" />
      </linearGradient>

      <radialGradient id={bulbGradId} cx="42%" cy="32%" r="65%" fx="40%" fy="28%">
        <stop offset="0%" stopColor={goldPalette.highlight} />
        <stop offset="30%" stopColor={goldPalette.bright} />
        <stop offset="65%" stopColor={goldPalette.mid} />
        <stop offset="88%" stopColor={goldPalette.bronze} />
        <stop offset="100%" stopColor={goldPalette.dark} />
      </radialGradient>

      <linearGradient id={rimGradId} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#4f2905" />
        <stop offset="28%" stopColor={goldPalette.highlight} />
        <stop offset="56%" stopColor={goldPalette.mid} />
        <stop offset="100%" stopColor="#3d1e03" />
      </linearGradient>
    </defs>
  );
}
