import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { theme } from "../components/theme";
import { fadeOut } from "../components/animations";

type Feature = {
  title: string;
  desc: string;
  icon: React.ReactNode;
};

// Matches the live sidebar in the Planbase app: Discover, Portfolio, Orbi AI, Collection.
const features: Feature[] = [
  {
    title: "Discover",
    desc: "Find projects and inspiration from architects worldwide.",
    icon: (
      <svg viewBox="0 0 40 40" width="52" height="52">
        <circle
          cx="20"
          cy="20"
          r="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
        />
        <path
          d="M14 26 L19 21 L23 23 L27 14 L22 18 L18 16 Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    title: "Portfolio",
    desc: "Build a living portfolio that feels as considered as your work.",
    icon: (
      <svg viewBox="0 0 40 40" width="52" height="52">
        <path
          d="M6 13 Q6 10 9 10 H17 L20 13 H31 Q34 13 34 16 V30 Q34 33 31 33 H9 Q6 33 6 30 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Orbi AI",
    desc: "An AI that understands drawings — not just words.",
    icon: (
      <svg viewBox="0 0 40 40" width="52" height="52">
        <path
          d="M20 6 L22.6 15 L31.6 15 L24.4 20.6 L27 29.6 L20 24 L13 29.6 L15.6 20.6 L8.4 15 L17.4 15 Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    title: "Collection",
    desc: "Save, group, and curate the work that inspires you.",
    icon: (
      <svg viewBox="0 0 40 40" width="52" height="52">
        <path
          d="M12 6 H28 Q30 6 30 8 V34 L20 27 L10 34 V8 Q10 6 12 6 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headProgress = spring({
    frame,
    fps,
    config: { damping: 16, mass: 0.8, stiffness: 120 },
  });
  const headY = interpolate(headProgress, [0, 1], [30, 0]);
  const sceneOpacity = fadeOut(frame, durationInFrames, 18);

  return (
    <AbsoluteFill
      style={{
        padding: "130px 70px",
        opacity: sceneOpacity,
      }}
    >
      <div
        style={{
          opacity: headProgress,
          transform: `translateY(${headY}px)`,
          textAlign: "center",
          marginBottom: 60,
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
          All in one place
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
          Everything
          <br />
          architects need.
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 26,
          marginTop: 30,
        }}
      >
        {features.map((f, i) => {
          const delay = 18 + i * 14;
          const p = spring({
            frame: frame - delay,
            fps,
            config: { damping: 15, mass: 0.8, stiffness: 110 },
          });
          const translateY = interpolate(p, [0, 1], [50, 0]);
          const scale = interpolate(p, [0, 1], [0.9, 1]);
          return (
            <div
              key={f.title}
              style={{
                background: theme.surface,
                border: `1px solid ${theme.border}`,
                borderRadius: 28,
                padding: "40px 34px",
                opacity: p,
                transform: `translateY(${translateY}px) scale(${scale})`,
                boxShadow: "0 18px 40px rgba(26, 26, 26, 0.06)",
              }}
            >
              <div
                style={{
                  width: 84,
                  height: 84,
                  borderRadius: 20,
                  background: theme.brandSoft,
                  color: theme.brand,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 26,
                }}
              >
                {f.icon}
              </div>
              <div
                style={{
                  fontSize: 48,
                  fontWeight: 800,
                  color: theme.ink,
                  letterSpacing: -1,
                  marginBottom: 10,
                }}
              >
                {f.title}
              </div>
              <div
                style={{
                  fontSize: 26,
                  color: theme.inkMuted,
                  lineHeight: 1.35,
                  fontWeight: 500,
                }}
              >
                {f.desc}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
