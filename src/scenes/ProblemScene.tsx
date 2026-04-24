import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { theme } from "../components/theme";
import { fadeOut } from "../components/animations";

// Stacks of imagined PDF project files — the "before Planbase" problem.
const PDFS = [
  { label: "Project_FINAL_v7.pdf", x: 6, y: 14, rot: -6, delay: 0 },
  { label: "portfolio-2023.pdf", x: 58, y: 8, rot: 5, delay: 5 },
  { label: "hotel-concept.zip", x: 62, y: 68, rot: -3, delay: 11 },
  { label: "drawings_export.pdf", x: 4, y: 66, rot: 6, delay: 17 },
  { label: "resume+work.pdf", x: 32, y: 38, rot: -2, delay: 22 },
];

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headlineProgress = spring({
    frame: frame - 4,
    fps,
    config: { damping: 16, mass: 0.8, stiffness: 110 },
  });
  const headlineY = interpolate(headlineProgress, [0, 1], [28, 0]);
  const sceneOpacity = fadeOut(frame, durationInFrames, 15);

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      {PDFS.map((item) => {
        const p = spring({
          frame: frame - item.delay,
          fps,
          config: { damping: 14, mass: 0.7, stiffness: 120 },
        });
        const wobble = Math.sin((frame - item.delay) / 14) * 1.4;
        return (
          <div
            key={item.label}
            style={{
              position: "absolute",
              left: `${item.x}%`,
              top: `${item.y}%`,
              transform: `rotate(${item.rot + wobble}deg) translateY(${
                50 * (1 - p)
              }px)`,
              opacity: p,
            }}
          >
            <PdfCard label={item.label} />
          </div>
        );
      })}

      <div
        style={{
          position: "absolute",
          top: "38%",
          left: 0,
          right: 0,
          textAlign: "center",
          padding: "0 70px",
          opacity: headlineProgress,
          transform: `translateY(${headlineY}px)`,
        }}
      >
        <div
          style={{
            fontSize: 92,
            fontWeight: 800,
            letterSpacing: -3,
            color: theme.ink,
            lineHeight: 1.02,
          }}
        >
          Your portfolio
          <br />
          deserves more
          <br />
          than a <span style={{ color: theme.brand }}>PDF</span>.
        </div>
      </div>

      {frame > 70 && (
        <div
          style={{
            position: "absolute",
            left: "8%",
            right: "8%",
            top: "46%",
            height: 8,
            background: theme.brand,
            borderRadius: 6,
            transform: `scaleX(${interpolate(frame - 70, [0, 18], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}) rotate(-3deg)`,
            transformOrigin: "left center",
            boxShadow: `0 0 24px ${theme.brand}55`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

const PdfCard: React.FC<{ label: string }> = ({ label }) => {
  return (
    <div
      style={{
        width: 320,
        background: theme.surface,
        border: `1px solid ${theme.border}`,
        borderRadius: 14,
        padding: "22px 22px 20px",
        boxShadow: "0 18px 36px rgba(0,0,0,0.12)",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            width: 44,
            height: 52,
            borderRadius: 6,
            background: theme.brandSoft,
            color: theme.brand,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: 0.5,
          }}
        >
          PDF
        </div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 600,
            color: theme.ink,
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
            flex: 1,
          }}
        >
          {label}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={barStyle(100)} />
        <div style={barStyle(85)} />
        <div style={barStyle(92)} />
        <div style={barStyle(70)} />
      </div>
    </div>
  );
};

const barStyle = (widthPct: number): React.CSSProperties => ({
  height: 6,
  borderRadius: 4,
  background: "rgba(26, 26, 26, 0.10)",
  width: `${widthPct}%`,
});
