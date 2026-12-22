'use client';

import { useEffect, useId, useRef, useState } from 'react';
import GoldenBorders, {
  ANIMATION_DEFAULTS,
  BORDER_CONFIG,
  SCROLL_DIMENSIONS,
  SCROLL_PALETTE,
  GoldenHandle,
  GoldenHandlesDefs,
} from './GoldenBorders';

/**
 * Organic, slightly distressed parchment silhouette path
 * with subtle deckled tears and irregular notches along the left and right edges.
 */
const DEFAULT_PARCHMENT_PATH = `
  M 118 142
  L 682 142
  L 680 176
  C 683 188, 678 198, 681 212
  L 679 235
  L 683 246 L 678 258 L 682 278
  C 685 294, 677 308, 681 322
  L 675 334 L 682 346 L 680 374
  C 684 392, 678 408, 681 428
  L 677 440 L 683 452 L 680 486
  C 683 502, 676 514, 681 526
  L 674 536 L 682 548 L 680 582
  C 684 602, 678 622, 682 642
  L 679 664 L 683 682 L 676 694 L 682 706
  C 684 726, 678 746, 681 766
  L 678 784 L 683 804 L 677 816 L 682 830
  C 684 852, 678 872, 681 892
  L 676 904 L 682 918 L 680 948
  C 683 966, 679 986, 682 1006
  L 679 1032 L 682 1058
  L 118 1058
  L 120 1024
  C 116 1004, 122 986, 118 966
  L 123 952 L 117 938 L 120 908
  C 116 888, 122 868, 118 848
  L 124 834 L 117 820 L 120 792
  C 116 774, 123 754, 119 734
  L 122 712 L 116 696 L 124 684 L 118 670
  C 116 648, 121 628, 119 608
  L 122 586 L 117 568 L 123 554 L 118 540
  C 116 518, 122 498, 119 478
  L 124 464 L 117 450 L 120 420
  C 116 402, 123 386, 118 368
  L 125 356 L 117 344 L 121 312
  C 116 292, 122 274, 118 256
  L 123 242 L 117 228 L 120 198
  C 116 180, 121 162, 118 142
  Z
`;

function ScrollBody({ palette, parchmentPath, idPrefix }) {
  const baseGradId = `${idPrefix}-parchment-base`;
  const edgeVignetteId = `${idPrefix}-parchment-vignette`;
  const innerShadeId = `${idPrefix}-parchment-inner-shade`;
  const grainFilterId = `${idPrefix}-parchment-grain`;
  const fineGrainFilterId = `${idPrefix}-parchment-fine-grain`;
  const sheetClipId = `${idPrefix}-parchment-sheet-clip`;
  const topRollerShadowId = `${idPrefix}-top-roller-shadow`;
  const bottomRollerShadowId = `${idPrefix}-bottom-roller-shadow`;

  return (
    <g>
      <defs>
        <radialGradient id={baseGradId} cx="50%" cy="48%" r="64%" fx="50%" fy="44%">
          <stop offset="0%" stopColor={palette.centerLight} />
          <stop offset="48%" stopColor={palette.midWarm} />
          <stop offset="84%" stopColor={palette.edgeTan} />
          <stop offset="100%" stopColor={palette.outerAged} />
        </radialGradient>

        <linearGradient id={edgeVignetteId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={palette.deckledBorder} stopOpacity="0.48" />
          <stop offset="5%" stopColor={palette.outerAged} stopOpacity="0.22" />
          <stop offset="16%" stopColor={palette.midWarm} stopOpacity="0" />
          <stop offset="84%" stopColor={palette.midWarm} stopOpacity="0" />
          <stop offset="95%" stopColor={palette.outerAged} stopOpacity="0.22" />
          <stop offset="100%" stopColor={palette.deckledBorder} stopOpacity="0.48" />
        </linearGradient>

        <linearGradient id={innerShadeId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={palette.outerAged} stopOpacity="0.34" />
          <stop offset="10%" stopColor={palette.edgeTan} stopOpacity="0.08" />
          <stop offset="50%" stopColor={palette.centerLight} stopOpacity="0" />
          <stop offset="90%" stopColor={palette.edgeTan} stopOpacity="0.08" />
          <stop offset="100%" stopColor={palette.outerAged} stopOpacity="0.34" />
        </linearGradient>

        <radialGradient id={`${idPrefix}-patina-center`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff4d8" stopOpacity="0.24" />
          <stop offset="65%" stopColor="#f5e2ba" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#f5e2ba" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${idPrefix}-patina-warm`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d9a55b" stopOpacity="0.18" />
          <stop offset="65%" stopColor="#d9a55b" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#d9a55b" stopOpacity="0" />
        </radialGradient>

        <filter id={grainFilterId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.024 0.028"
            numOctaves="5"
            seed="11"
            result="cloudNoise"
          />
          <feColorMatrix
            in="cloudNoise"
            type="matrix"
            values="
              0.22 0    0    0 0.62
              0    0.19 0    0 0.50
              0    0    0.14 0 0.34
              0    0    0    0.26 0"
            result="warmMottle"
          />
          <feBlend in="SourceGraphic" in2="warmMottle" mode="multiply" />
        </filter>

        <filter id={fineGrainFilterId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.16"
            numOctaves="3"
            seed="27"
            result="fineNoise"
          />
          <feDiffuseLighting
            in="fineNoise"
            lightingColor="#fff4d8"
            surfaceScale="0.95"
            result="litPaper"
          >
            <feDistantLight azimuth="48" elevation="62" />
          </feDiffuseLighting>
          <feComposite in="litPaper" in2="SourceAlpha" operator="in" />
        </filter>

        <clipPath id={sheetClipId}>
          <path d={parchmentPath} />
        </clipPath>

        <linearGradient id={topRollerShadowId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={palette.rollerShadow} stopOpacity="0.52" />
          <stop offset="35%" stopColor={palette.rollerShadow} stopOpacity="0.22" />
          <stop offset="100%" stopColor={palette.rollerShadow} stopOpacity="0" />
        </linearGradient>

        <linearGradient id={bottomRollerShadowId} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor={palette.rollerShadow} stopOpacity="0.52" />
          <stop offset="35%" stopColor={palette.rollerShadow} stopOpacity="0.22" />
          <stop offset="100%" stopColor={palette.rollerShadow} stopOpacity="0" />
        </linearGradient>
      </defs>

      <g clipPath={`url(#${sheetClipId})`}>
        <path d={parchmentPath} fill={`url(#${baseGradId})`} />

        <path
          d={parchmentPath}
          fill={`url(#${baseGradId})`}
          filter={`url(#${grainFilterId})`}
          opacity="0.72"
        />

        <rect
          x="110"
          y="138"
          width="580"
          height="924"
          fill="#ffffff"
          filter={`url(#${fineGrainFilterId})`}
          opacity="0.18"
          style={{ mixBlendMode: 'multiply' }}
        />

        <path d={parchmentPath} fill={`url(#${edgeVignetteId})`} />
        <path d={parchmentPath} fill={`url(#${innerShadeId})`} />

        <ellipse cx="260" cy="360" rx="140" ry="180" fill={`url(#${idPrefix}-patina-warm)`} />
        <ellipse cx="545" cy="710" rx="145" ry="190" fill={`url(#${idPrefix}-patina-warm)`} />
        <ellipse cx="395" cy="540" rx="210" ry="260" fill={`url(#${idPrefix}-patina-center)`} />

        <path
          d={parchmentPath}
          fill="none"
          stroke={palette.deckledBorder}
          strokeWidth="2.4"
          opacity="0.62"
        />

        <g className="curl-shadow-top">
          <rect
            x="110"
            y="144"
            width="580"
            height="46"
            fill={`url(#${topRollerShadowId})`}
          />
        </g>

        <g className="curl-shadow-bottom">
          <rect
            x="110"
            y="1010"
            width="580"
            height="46"
            fill={`url(#${bottomRollerShadowId})`}
          />
        </g>
      </g>
    </g>
  );
}

function RollerBarrel({
  path,
  gradientId,
  textureId,
  shadeId,
  trimId,
  clipId,
  centerY,
  outlineColor,
  wrapClassName,
  wrapLines,
  trims,
}) {
  return (
    <g className="roller-barrel" style={{ transformOrigin: `400px ${centerY}px` }}>
      <path d={path} fill={`url(#${gradientId})`} />
      <path
        d={path}
        fill={`url(#${gradientId})`}
        filter={`url(#${textureId})`}
        opacity="0.65"
      />

      <g clipPath={`url(#${clipId})`}>
        <g className={wrapClassName}>
          {wrapLines.map((line) => (
            <path
              key={line.d}
              d={line.d}
              fill="none"
              stroke={line.stroke}
              strokeWidth={line.strokeWidth}
              opacity={line.opacity}
            />
          ))}
        </g>
        <path d={path} fill={`url(#${shadeId})`} />
      </g>

      <path d={path} fill="none" stroke={outlineColor} strokeWidth="1.3" opacity="0.72" />

      {trims.map(({ x, yOffset, height }) => (
        <rect
          key={x}
          x={x}
          y={centerY + yOffset}
          width="5"
          height={height}
          rx="2"
          fill={`url(#${trimId})`}
          stroke="#5a3006"
          strokeWidth="0.6"
        />
      ))}
    </g>
  );
}

function ScrollRollers({ goldPalette, parchmentPalette, dimensions, idPrefix }) {
  const topBarrelGradId = `${idPrefix}-top-barrel-grad`;
  const bottomBarrelGradId = `${idPrefix}-bottom-barrel-grad`;
  const barrelHorizShadeId = `${idPrefix}-barrel-horiz-shade`;
  const goldTrimId = `${idPrefix}-roller-gold-trim`;
  const barrelTextureId = `${idPrefix}-roller-grain`;
  const topClipId = `${idPrefix}-top-barrel-clip`;
  const bottomClipId = `${idPrefix}-bottom-barrel-clip`;

  const topCy = dimensions.topRollerCenterY;
  const bottomCy = dimensions.bottomRollerCenterY;

  const topBarrelPath = `
    M 94 ${topCy - 36}
    C 210 ${topCy - 38}, 340 ${topCy - 33}, 480 ${topCy - 36}
    C 580 ${topCy - 38}, 655 ${topCy - 42}, 706 ${topCy - 43}
    C 712 ${topCy - 18}, 712 ${topCy + 20}, 706 ${topCy + 42}
    C 640 ${topCy + 35}, 520 ${topCy + 32}, 395 ${topCy + 34}
    C 270 ${topCy + 35}, 165 ${topCy + 38}, 94 ${topCy + 41}
    C 88 ${topCy + 16}, 88 ${topCy - 16}, 94 ${topCy - 36}
    Z
  `;

  const bottomBarrelPath = `
    M 94 ${bottomCy - 39}
    C 215 ${bottomCy - 34}, 360 ${bottomCy - 32}, 495 ${bottomCy - 34}
    C 590 ${bottomCy - 36}, 655 ${bottomCy - 38}, 706 ${bottomCy - 40}
    C 712 ${bottomCy - 14}, 712 ${bottomCy + 18}, 706 ${bottomCy + 40}
    C 605 ${bottomCy + 43}, 480 ${bottomCy + 39}, 360 ${bottomCy + 37}
    C 245 ${bottomCy + 36}, 160 ${bottomCy + 40}, 94 ${bottomCy + 42}
    C 88 ${bottomCy + 16}, 88 ${bottomCy - 18}, 94 ${bottomCy - 39}
    Z
  `;

  const rollers = [
    {
      key: 'top',
      centerY: topCy,
      path: topBarrelPath,
      gradientId: topBarrelGradId,
      clipId: topClipId,
      outlineColor: '#6e4214',
      wrapClassName: 'wrap-lines-top',
      wrapLines: [
        {
          d: `M 90 ${topCy - 12} Q 400 ${topCy - 9}, 710 ${topCy - 14}`,
          stroke: '#8e5e26',
          strokeWidth: '1.2',
          opacity: '0.28',
        },
        {
          d: `M 90 ${topCy + 14} Q 400 ${topCy + 11}, 710 ${topCy + 15}`,
          stroke: '#8e5e26',
          strokeWidth: '1.1',
          opacity: '0.24',
        },
        {
          d: `M 90 ${topCy + 27} Q 400 ${topCy + 24}, 710 ${topCy + 28}`,
          stroke: '#6b4014',
          strokeWidth: '1.6',
          opacity: '0.34',
        },
      ],
      trims: [
        { x: 92, yOffset: -38, height: 80 },
        { x: 703, yOffset: -43, height: 85 },
      ],
    },
    {
      key: 'bottom',
      centerY: bottomCy,
      path: bottomBarrelPath,
      gradientId: bottomBarrelGradId,
      clipId: bottomClipId,
      outlineColor: '#663c10',
      wrapClassName: 'wrap-lines-bottom',
      wrapLines: [
        {
          d: `M 90 ${bottomCy - 24} Q 400 ${bottomCy - 21}, 710 ${bottomCy - 25}`,
          stroke: '#6b4014',
          strokeWidth: '1.6',
          opacity: '0.34',
        },
        {
          d: `M 90 ${bottomCy - 10} Q 400 ${bottomCy - 8}, 710 ${bottomCy - 11}`,
          stroke: '#8e5e26',
          strokeWidth: '1.1',
          opacity: '0.24',
        },
        {
          d: `M 90 ${bottomCy + 16} Q 400 ${bottomCy + 19}, 710 ${bottomCy + 15}`,
          stroke: '#8e5e26',
          strokeWidth: '1.2',
          opacity: '0.28',
        },
      ],
      trims: [
        { x: 92, yOffset: -40, height: 82 },
        { x: 703, yOffset: -41, height: 82 },
      ],
    },
  ];

  return (
    <g>
      <defs>
        <GoldenHandlesDefs goldPalette={goldPalette} idPrefix={idPrefix} />

        <linearGradient id={topBarrelGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#9c6c2d" />
          <stop offset="12%" stopColor="#d4a660" />
          <stop offset="30%" stopColor={parchmentPalette.centerLight} />
          <stop offset="46%" stopColor="#fff4d6" />
          <stop offset="68%" stopColor={parchmentPalette.edgeTan} />
          <stop offset="86%" stopColor="#b07c3c" />
          <stop offset="100%" stopColor="#6a3e12" />
        </linearGradient>

        <linearGradient id={bottomBarrelGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#754718" />
          <stop offset="14%" stopColor="#c4914e" />
          <stop offset="34%" stopColor={parchmentPalette.centerLight} />
          <stop offset="50%" stopColor="#fff3d2" />
          <stop offset="72%" stopColor={parchmentPalette.edgeTan} />
          <stop offset="90%" stopColor="#99672a" />
          <stop offset="100%" stopColor="#58320b" />
        </linearGradient>

        <linearGradient id={barrelHorizShadeId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5e360c" stopOpacity="0.48" />
          <stop offset="4%" stopColor="#8c5a22" stopOpacity="0.14" />
          <stop offset="15%" stopColor="#fff3d6" stopOpacity="0" />
          <stop offset="85%" stopColor="#fff3d6" stopOpacity="0" />
          <stop offset="96%" stopColor="#8c5a22" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#5e360c" stopOpacity="0.48" />
        </linearGradient>

        <linearGradient id={goldTrimId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={goldPalette.dark} />
          <stop offset="25%" stopColor={goldPalette.bright} />
          <stop offset="50%" stopColor={goldPalette.highlight} />
          <stop offset="75%" stopColor={goldPalette.mid} />
          <stop offset="100%" stopColor={goldPalette.dark} />
        </linearGradient>
        <filter id={barrelTextureId} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.045 0.08"
            numOctaves="4"
            seed="7"
            result="rollNoise"
          />
          <feColorMatrix
            in="rollNoise"
            type="matrix"
            values="
              0.2 0   0   0 0.65
              0   0.18 0  0 0.52
              0   0   0.12 0 0.35
              0   0   0   0.22 0"
            result="rollTint"
          />
          <feBlend in="SourceGraphic" in2="rollTint" mode="multiply" />
        </filter>

        <clipPath id={topClipId}>
          <path d={topBarrelPath} />
        </clipPath>
        <clipPath id={bottomClipId}>
          <path d={bottomBarrelPath} />
        </clipPath>
      </defs>

      {rollers.map((roller) => (
        <g key={roller.key} className={`roller-${roller.key}`}>
          {[91, 709].map((x) => (
            <GoldenHandle
              key={x}
              x={x}
              y={roller.centerY}
              side={x === 91 ? 'left' : 'right'}
              idPrefix={idPrefix}
            />
          ))}
          <RollerBarrel
            {...roller}
            textureId={barrelTextureId}
            shadeId={barrelHorizShadeId}
            trimId={goldTrimId}
          />
        </g>
      ))}
    </g>
  );
}

/**
 * Reusable, zero-JS-overhead animated antique parchment scroll component.
 * Works in both React Server Components and Client Components.
 */
function ParchmentScroll({
  mode = ANIMATION_DEFAULTS.initialMode,
  initialMode,
  duration = ANIMATION_DEFAULTS.duration,
  delay = ANIMATION_DEFAULTS.delay,
  easing = ANIMATION_DEFAULTS.easing,
  maxWidth = '580px',
  palette = {},
  borderConfig = {},
  dimensions = {},
  parchmentPath = DEFAULT_PARCHMENT_PATH,
  ariaLabel = 'Animated gold-trimmed antique parchment scroll',
  className = '',
  style,
  children,
}) {
  const rawId = useId();
  const idPrefix = `scroll-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const effectiveMode = initialMode ?? mode;
  const containerRef = useRef(null);
  const [hasEnteredViewport, setHasEnteredViewport] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  useEffect(() => {
    if (effectiveMode !== 'animate') return;

    const container = containerRef.current;
    if (!container) return;

    if (!('IntersectionObserver' in window)) {
      setHasEnteredViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredViewport(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [effectiveMode]);

  const mergedPalette = {
    parchment: { ...SCROLL_PALETTE.parchment, ...(palette.parchment || {}) },
    gold: { ...SCROLL_PALETTE.gold, ...(palette.gold || {}) },
  };

  const mergedBorders = {
    ...BORDER_CONFIG,
    ...borderConfig,
    outer: { ...BORDER_CONFIG.outer, ...(borderConfig.outer || {}) },
    inner: { ...BORDER_CONFIG.inner, ...(borderConfig.inner || {}) },
  };

  const mergedDimensions = { ...SCROLL_DIMENSIONS, ...dimensions };

  const cssVars = {
    '--scroll-duration': `${duration}s`,
    '--scroll-delay': `${delay}s`,
    '--scroll-easing': easing,
    '--roller-travel': `${mergedDimensions.rollerTravelY}px`,
    '--scroll-max-width': typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth,
    ...style,
  };

  const viewBox = `0 ${mergedDimensions.viewBoxMinY} ${mergedDimensions.viewBoxWidth} ${mergedDimensions.viewBoxHeight}`;
  const state =
    effectiveMode === 'opened'
      ? 'opened'
      : effectiveMode === 'closed'
        ? 'closed'
        : hasOpened
          ? 'opened'
          : hasEnteredViewport
            ? 'animate'
            : 'closed';

  return (
    <div
      ref={containerRef}
      className={`flex w-full max-w-full flex-col items-center justify-center overflow-x-clip bg-transparent ${className}`.trim()}
    >
      <div
        className="relative aspect-[800/1260] w-[min(100%,calc(94vh*0.6452),var(--scroll-max-width))] max-w-full bg-transparent"
        data-state={state}
        style={cssVars}
      >
        <svg
          className="layer-parchment absolute inset-0 block h-full w-full bg-transparent"
          onAnimationEnd={(event) => {
            if (event.animationName === 'unrollParchmentSheet') {
              setHasOpened(true);
            }
          }}
          viewBox={viewBox}
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g transform="translate(-28 -88) scale(1.07 1.18)">
            <ScrollBody
              palette={mergedPalette.parchment}
              parchmentPath={parchmentPath}
              idPrefix={`${idPrefix}-sheet`}
            />
          </g>

          <GoldenBorders
            config={mergedBorders}
            goldPalette={mergedPalette.gold}
            idPrefix={`${idPrefix}-border`}
          />

          {children && (
            <foreignObject x="174" y="145" width="452" height="950">
              <div className="flex h-full w-full flex-col items-center justify-center overflow-y-auto bg-transparent px-[26px] py-5 text-center font-[Georgia,'Palatino_Linotype','Book_Antiqua',Palatino,serif] text-[16px] leading-[1.65] text-[#4a2910]">
                {children}
              </div>
            </foreignObject>
          )}
        </svg>

        <svg
          className="layer-foreground absolute inset-0 block h-full w-full overflow-visible bg-transparent"
          viewBox={viewBox}
          role="img"
          aria-label={ariaLabel}
          xmlns="http://www.w3.org/2000/svg"
        >
          <ScrollRollers
            goldPalette={mergedPalette.gold}
            parchmentPalette={mergedPalette.parchment}
            dimensions={mergedDimensions}
            idPrefix={`${idPrefix}-rollers`}
          />
        </svg>
      </div>
    </div>
  );
}

export default ParchmentScroll;
