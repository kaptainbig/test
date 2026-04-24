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
  accent: string;
};

const features: Feature[] = [
  {
    title: "Plans",
    desc: "Capture every project in one canvas.",
    accent: theme.brandBright,
    icon: (
      <svg viewBox="0 0 40 40" width="54" height="54">
        <rect x="6" y="6" width="28" height="28" rx="6" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M12 16 H28 M12 22 H24 M12 28 H20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Tasks",
    desc: "Break goals into doable steps.",
    accent: theme.accent,
    icon: (
      <svg viewBox="0 0 40 40" width="54" height="54">
        <circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M13 20 L18 25 L28 15" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Calendar",
    desc: "See timing, not just to-dos.",
    accent: theme.accentWarm,
    icon: (
      <svg viewBox="0 0 40 40" width="54" height="54">
        <rect x="6" y="9" width="28" height="25" rx="4" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M6 17 H34 M14 6 V13 M26 6 V13" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <rect x="14" y="22" width="5" height="5" rx="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Teams",
    desc: "Align everyone in real time.",
    accent: "#FF6FB5",
    icon: (
      <svg viewBox="0 0 40 40" width="54" height="54">
        <circle cx="14" cy="16" r="5" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="26" cy="16" r="5" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M6 32 Q6 24 14 24 Q22 24 22 32" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M18 32 Q18 24 26 24 Q34 24 34 32" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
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
        padding: "120px 70px",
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
            fontSize: 38,
            color: theme.brandBright,
            fontWeight: 700,
            letterSpacing: 6,
            textTransform: "uppercase",
            marginBottom: 18,
          }}
        >
          One app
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
          Everything you
          <br />
          need to plan.
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 28,
          marginTop: 40,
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
          const scale = interpolate(p, [0, 1], [0.85, 1]);
          return (
            <div
              key={f.title}
              style={{
                background: theme.surface,
                border: `1px solid ${theme.border}`,
                borderRadius: 32,
                padding: "44px 38px",
                opacity: p,
                transform: `translateY(${translateY}px) scale(${scale})`,
                backdropFilter: "blur(12px)",
              }}
            >
              <div
                style={{
                  width: 92,
                  height: 92,
                  borderRadius: 22,
                  background: `${f.accent}22`,
                  color: f.accent,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 28,
                  border: `1px solid ${f.accent}55`,
                }}
              >
                {f.icon}
              </div>
              <div
                style={{
                  fontSize: 52,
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
                  fontSize: 28,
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
