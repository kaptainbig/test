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
  { stat: "10x", label: "Faster planning" },
  { stat: "0", label: "Missed deadlines" },
  { stat: "1", label: "Source of truth" },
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
        padding: "160px 70px",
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
            fontSize: 38,
            color: theme.accent,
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
            fontSize: 96,
            fontWeight: 800,
            color: theme.ink,
            letterSpacing: -3,
            lineHeight: 1.05,
          }}
        >
          Clarity,
          <br />
          on autopilot.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 28,
        }}
      >
        {benefits.map((b, i) => {
          const delay = 20 + i * 18;
          const p = spring({
            frame: frame - delay,
            fps,
            config: { damping: 15, mass: 0.8, stiffness: 110 },
          });
          const x = interpolate(p, [0, 1], [60, 0]);
          const numP = spring({
            frame: frame - (delay + 8),
            fps,
            config: { damping: 12, mass: 0.7, stiffness: 130 },
          });

          return (
            <div
              key={b.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 40,
                padding: "38px 44px",
                background: theme.surface,
                border: `1px solid ${theme.border}`,
                borderRadius: 32,
                opacity: p,
                transform: `translateX(${x}px)`,
                backdropFilter: "blur(12px)",
              }}
            >
              <div
                style={{
                  fontSize: 140,
                  fontWeight: 800,
                  letterSpacing: -6,
                  background: `linear-gradient(135deg, ${theme.brandBright}, ${theme.accent})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  lineHeight: 1,
                  minWidth: 200,
                  transform: `scale(${numP})`,
                  transformOrigin: "left center",
                }}
              >
                {b.stat}
              </div>
              <div
                style={{
                  fontSize: 42,
                  color: theme.ink,
                  fontWeight: 700,
                  letterSpacing: -1,
                }}
              >
                {b.label}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
