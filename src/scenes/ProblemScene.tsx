import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { theme } from "../components/theme";
import { fadeOut, slideInUp } from "../components/animations";

const CHAOS = [
  { text: "Notes app", x: 8, y: 18, rot: -8, delay: 0 },
  { text: "Sticky notes", x: 62, y: 10, rot: 6, delay: 6 },
  { text: "15 tabs open", x: 55, y: 72, rot: -4, delay: 12 },
  { text: "Another doc?", x: 6, y: 68, rot: 7, delay: 18 },
  { text: "Where was it?", x: 30, y: 42, rot: -3, delay: 24 },
  { text: "Lost in Slack", x: 60, y: 40, rot: 5, delay: 30 },
];

export const ProblemScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const headlineStyle = slideInUp(frame, fps, 4, 40);
  const sceneOpacity = fadeOut(frame, durationInFrames, 15);

  return (
    <AbsoluteFill style={{ opacity: sceneOpacity }}>
      {/* Chaos of sticky notes */}
      {CHAOS.map((item) => {
        const p = slideInUp(frame, fps, item.delay, 30);
        const wobble = Math.sin((frame - item.delay) / 10) * 2;
        return (
          <div
            key={item.text}
            style={{
              position: "absolute",
              left: `${item.x}%`,
              top: `${item.y}%`,
              transform: `rotate(${item.rot + wobble}deg) translateY(${
                60 * (1 - (p.opacity as number))
              }px)`,
              opacity: (p.opacity as number) * 0.85,
              background: "#FFE27A",
              color: "#2A2512",
              padding: "22px 30px",
              borderRadius: 8,
              fontSize: 30,
              fontWeight: 600,
              boxShadow: "0 12px 30px rgba(0,0,0,0.4)",
              fontFamily: '"Caveat", "Bradley Hand", cursive',
            }}
          >
            {item.text}
          </div>
        );
      })}

      {/* Headline */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: 0,
          right: 0,
          textAlign: "center",
          padding: "0 60px",
          ...headlineStyle,
        }}
      >
        <div
          style={{
            fontSize: 84,
            fontWeight: 800,
            letterSpacing: -2,
            color: theme.ink,
            lineHeight: 1.05,
          }}
        >
          Plans scattered
          <br />
          everywhere?
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 40,
            color: theme.inkMuted,
            fontWeight: 500,
          }}
        >
          Sticky notes. Docs. Tabs. Chats.
        </div>
      </div>

      {/* Big red strike */}
      {frame > 60 && (
        <div
          style={{
            position: "absolute",
            left: "10%",
            right: "10%",
            top: "48%",
            height: 10,
            background: "linear-gradient(90deg, transparent, #FF5B8A, transparent)",
            transform: `scaleX(${interpolate(frame - 60, [0, 18], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}) rotate(-4deg)`,
            transformOrigin: "left center",
            borderRadius: 6,
            boxShadow: "0 0 30px #FF5B8A",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
