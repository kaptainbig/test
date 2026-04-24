import { theme } from "./theme";

type Props = {
  size?: number;
};

/**
 * Planbase wordmark: black "Plan" + orange stylized "b" (tall ascender,
 * wide teardrop/hook bowl descending below the baseline) + black "ase".
 */
export const Logo: React.FC<Props> = ({ size = 200 }) => {
  const fontSize = size;

  // SVG viewBox: 90 x 200, baseline at y=150.
  const VB_W = 90;
  const VB_H = 200;
  const BASELINE_Y = 150;

  const bSvgWidth = fontSize * 0.88;
  const bSvgHeight = bSvgWidth * (VB_H / VB_W);
  const descenderPct = (VB_H - BASELINE_Y) / VB_H;
  const bottomOffsetPx = -bSvgHeight * descenderPct;

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "flex-end",
        fontFamily:
          '"Inter", -apple-system, BlinkMacSystemFont, "Helvetica Neue", "Segoe UI", sans-serif',
        fontWeight: 900,
        letterSpacing: -fontSize * 0.035,
        fontSize,
        lineHeight: 1,
        color: theme.ink,
      }}
    >
      <span>Plan</span>
      <span
        style={{
          position: "relative",
          display: "inline-block",
          width: bSvgWidth * 0.92,
          height: fontSize * 0.75,
          // small negative left margin so bowl tucks up against the "n"
          marginLeft: -fontSize * 0.02,
        }}
      >
        <svg
          width={bSvgWidth}
          height={bSvgHeight}
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          style={{
            position: "absolute",
            left: 0,
            bottom: bottomOffsetPx,
            overflow: "visible",
          }}
        >
          <g
            stroke={theme.brand}
            strokeWidth={14}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Vertical stem — ascender top down to baseline */}
            <line x1="22" y1="34" x2="22" y2="150" />
            {/* Wide teardrop bowl with pointed tip below baseline */}
            <path
              d="M 22 98
                 C 50 74, 82 84, 80 128
                 C 78 160, 55 186, 42 182
                 C 28 178, 22 166, 22 148"
            />
          </g>
        </svg>
      </span>
      <span>ase</span>
    </div>
  );
};
