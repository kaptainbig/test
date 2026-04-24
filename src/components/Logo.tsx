import { theme } from "./theme";

type Props = {
  size?: number;
};

/**
 * Planbase wordmark — "Plan" in black + "b" in orange with a small
 * hook swash on top, then "ase" in black. Approximation of the
 * brand lockup from the site.
 */
export const Logo: React.FC<Props> = ({ size = 200 }) => {
  // Size is the target text height in px.
  const fontSize = size;
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "baseline",
        fontFamily:
          '"Inter", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
        fontWeight: 800,
        letterSpacing: -fontSize * 0.025,
        fontSize,
        lineHeight: 1,
        color: theme.ink,
      }}
    >
      <span>Plan</span>
      <span
        style={{
          position: "relative",
          color: theme.brand,
          display: "inline-block",
        }}
      >
        {/* hook / swash on top of the b */}
        <svg
          viewBox="0 0 40 30"
          width={fontSize * 0.55}
          height={fontSize * 0.42}
          style={{
            position: "absolute",
            left: fontSize * 0.05,
            top: -fontSize * 0.28,
          }}
        >
          <path
            d="M4 24 C 4 8, 22 2, 34 8 C 38 10, 36 18, 30 16"
            fill="none"
            stroke={theme.brand}
            strokeWidth={fontSize * 0.038}
            strokeLinecap="round"
          />
        </svg>
        b
      </span>
      <span>ase</span>
    </div>
  );
};
