import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { theme } from "../components/theme";
import { fadeOut } from "../components/animations";

const tasks = [
  { label: "Launch landing page", done: true, color: theme.accent },
  { label: "Design hero section", done: true, color: theme.brandBright },
  { label: "Write trailer script", done: true, color: theme.accentWarm },
  { label: "Record demo video", done: false, color: "#FF6FB5" },
  { label: "Post on social", done: false, color: theme.brand },
];

export const ProductMockScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const mockProgress = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.9, stiffness: 110 },
  });
  const mockY = interpolate(mockProgress, [0, 1], [80, 0]);
  const mockScale = interpolate(mockProgress, [0, 1], [0.92, 1]);

  const sceneOpacity = fadeOut(frame, durationInFrames, 18);

  return (
    <AbsoluteFill
      style={{
        padding: "140px 60px",
        opacity: sceneOpacity,
        alignItems: "center",
      }}
    >
      <div
        style={{
          fontSize: 80,
          fontWeight: 800,
          color: theme.ink,
          letterSpacing: -2,
          textAlign: "center",
          marginBottom: 60,
          lineHeight: 1.05,
          opacity: interpolate(frame, [0, 16], [0, 1], {
            extrapolateRight: "clamp",
          }),
          transform: `translateY(${interpolate(frame, [0, 16], [20, 0], {
            extrapolateRight: "clamp",
          })}px)`,
        }}
      >
        Capture. Plan. Ship.
      </div>

      {/* Mock app window */}
      <div
        style={{
          width: "100%",
          borderRadius: 32,
          background: "linear-gradient(180deg, #131735 0%, #0c0f26 100%)",
          border: `1px solid ${theme.border}`,
          boxShadow: "0 40px 80px rgba(0,0,0,0.55), 0 0 80px rgba(107,138,255,0.18)",
          overflow: "hidden",
          opacity: mockProgress,
          transform: `translateY(${mockY}px) scale(${mockScale})`,
        }}
      >
        {/* Title bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "20px 24px",
            borderBottom: `1px solid ${theme.border}`,
            gap: 10,
          }}
        >
          <div style={dotStyle("#FF6159")} />
          <div style={dotStyle("#FFBD2E")} />
          <div style={dotStyle("#28C840")} />
          <div
            style={{
              marginLeft: 20,
              fontSize: 22,
              color: theme.inkMuted,
              fontWeight: 600,
            }}
          >
            Planbase · Launch Plan
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: 36 }}>
          <div
            style={{
              fontSize: 44,
              fontWeight: 800,
              color: theme.ink,
              marginBottom: 10,
              letterSpacing: -1,
            }}
          >
            This week
          </div>
          <div
            style={{
              fontSize: 26,
              color: theme.inkFaint,
              marginBottom: 30,
              fontWeight: 500,
            }}
          >
            Apr 22 – Apr 28
          </div>

          {tasks.map((t, i) => {
            const delay = 24 + i * 10;
            const p = spring({
              frame: frame - delay,
              fps,
              config: { damping: 16, mass: 0.7, stiffness: 120 },
            });
            const x = interpolate(p, [0, 1], [-40, 0]);
            // check animates in a bit after the row
            const checkP =
              t.done
                ? spring({
                    frame: frame - (delay + 16),
                    fps,
                    config: { damping: 14, mass: 0.6, stiffness: 140 },
                  })
                : 0;

            return (
              <div
                key={t.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                  padding: "22px 24px",
                  marginBottom: 14,
                  borderRadius: 18,
                  background: theme.surfaceStrong,
                  border: `1px solid ${theme.border}`,
                  opacity: p,
                  transform: `translateX(${x}px)`,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: t.done ? t.color : "transparent",
                    border: `2px solid ${t.color}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {t.done && (
                    <svg width="22" height="22" viewBox="0 0 24 24">
                      <path
                        d="M5 12 L10 17 L19 7"
                        fill="none"
                        stroke="#0a0d1f"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeDasharray="30"
                        strokeDashoffset={30 - 30 * checkP}
                      />
                    </svg>
                  )}
                </div>
                <div
                  style={{
                    fontSize: 32,
                    color: t.done ? theme.inkFaint : theme.ink,
                    fontWeight: 600,
                    textDecoration: t.done ? "line-through" : "none",
                    flex: 1,
                  }}
                >
                  {t.label}
                </div>
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 999,
                    background: t.color,
                    boxShadow: `0 0 14px ${t.color}`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const dotStyle = (color: string): React.CSSProperties => ({
  width: 16,
  height: 16,
  borderRadius: 999,
  background: color,
});
