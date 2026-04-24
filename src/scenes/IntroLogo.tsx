import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Logo } from "../components/Logo";
import { theme } from "../components/theme";
import { fadeOut } from "../components/animations";

export const IntroLogo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const logoProgress = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.9, stiffness: 120 },
  });
  const logoScale = interpolate(logoProgress, [0, 1], [0.8, 1]);

  const taglineProgress = spring({
    frame: frame - 18,
    fps,
    config: { damping: 16, mass: 0.8, stiffness: 110 },
  });
  const taglineY = interpolate(taglineProgress, [0, 1], [28, 0]);

  const sceneOpacity = fadeOut(frame, durationInFrames, 18);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        opacity: sceneOpacity,
      }}
    >
      <div
        style={{
          transform: `scale(${logoScale})`,
          opacity: logoProgress,
        }}
      >
        <Logo size={220} />
      </div>

      <div
        style={{
          marginTop: 100,
          fontSize: 40,
          fontWeight: 500,
          color: theme.inkMuted,
          opacity: taglineProgress,
          transform: `translateY(${taglineY}px)`,
          letterSpacing: 0.5,
          textAlign: "center",
          padding: "0 80px",
          lineHeight: 1.25,
        }}
      >
        For architects.
        <br />
        Built for portfolios.
      </div>
    </AbsoluteFill>
  );
};
