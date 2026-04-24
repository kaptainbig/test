import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { theme } from "../components/theme";
import { fadeOut } from "../components/animations";

const benefits = [
  {
    headline: "Stand out to clients.",
    sub: "A portfolio site that looks like your practice.",
  },
  {
    headline: "Get discovered.",
    sub: "Architects around the world find your work.",
  },
  {
    headline: "No more PDFs.",
    sub: "Upload once, share anywhere.",
  },
];

export const BenefitsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const sceneOpacity = fadeOut(frame, durationInFrames, 18);

  const headProgress = spring({
    frame,
    fps,
    config: { damping: 16, mass: 0.8, stiffness: 120 },
  });
  const headY = interpolate(headProgress, [0, 1], [30, 0]);

  return (
    <AbsoluteFill
      style={{
        padding: "150px 70px",
        opacity: sceneOpacity,
        justifyContent: "center",
      }}
    >
      <div
        style={{
          opacity: headProgress,
          transform: `translateY(${headY}px)`,
          textAlign: "center",
          marginBottom: 80,
        }}
      >
        <div
          style={{
            fontSize: 32,
            color: theme.brand,
            fontWeight: 700,
            letterSpacing: 6,
            textTransform: "uppercase",
            marginBottom: 18,
          }}
        >
          Why Planbase
        </div>
        <div
          style={{
            fontSize: 92,
            fontWeight: 800,
            color: theme.ink,
            letterSpacing: -3,
            lineHeight: 1.02,
          }}
        >
          Your work,
          <br />
          <span style={{ color: theme.brand }}>seen.</span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        {benefits.map((b, i) => {
          const delay = 20 + i * 18;
          const p = spring({
            frame: frame - delay,
            fps,
            config: { damping: 15, mass: 0.8, stiffness: 110 },
          });
          const x = interpolate(p, [0, 1], [60, 0]);

          return (
            <div
              key={b.headline}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 34,
                padding: "32px 40px",
                background: theme.surface,
                border: `1px solid ${theme.border}`,
                borderRadius: 28,
                opacity: p,
                transform: `translateX(${x}px)`,
                boxShadow: "0 18px 40px rgba(26, 26, 26, 0.06)",
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 18,
                  background: theme.brandSoft,
                  color: theme.brand,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="34" height="34" viewBox="0 0 24 24">
                  <path
                    d="M5 12 L10 17 L19 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div>
                <div
                  style={{
                    fontSize: 42,
                    fontWeight: 800,
                    color: theme.ink,
                    letterSpacing: -1,
                    lineHeight: 1.05,
                  }}
                >
                  {b.headline}
                </div>
                <div
                  style={{
                    fontSize: 26,
                    color: theme.inkMuted,
                    fontWeight: 500,
                    marginTop: 6,
                    lineHeight: 1.3,
                  }}
                >
                  {b.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
