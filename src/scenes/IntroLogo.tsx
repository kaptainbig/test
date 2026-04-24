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
    config: { damping: 12, mass: 0.9, stiffness: 120 },
  });

  const logoScale = interpolate(logoProgress, [0, 1], [0.6, 1]);
  const logoRotate = interpolate(logoProgress, [0, 1], [-12, 0]);

  const wordmarkProgress = spring({
    frame: frame - 15,
    fps,
    config: { damping: 16, mass: 0.8, stiffness: 110 },
  });
  const wordmarkY = interpolate(wordmarkProgress, [0, 1], [40, 0]);

  const taglineProgress = spring({
    frame: frame - 32,
    fps,
    config: { damping: 16, mass: 0.8, stiffness: 110 },
  });
  const taglineY = interpolate(taglineProgress, [0, 1], [20, 0]);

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
          transform: `scale(${logoScale}) rotate(${logoRotate}deg)`,
          opacity: logoProgress,
          filter: `drop-shadow(0 20px 40px ${theme.brandDeep}66)`,
        }}
      >
        <Logo size={240} />
      </div>

      <div
        style={{
          marginTop: 48,
          fontSize: 140,
          fontWeight: 800,
          letterSpacing: -4,
          color: theme.ink,
          opacity: wordmarkProgress,
          transform: `translateY(${wordmarkY}px)`,
          lineHeight: 1,
        }}
      >
        Planbase
      </div>

      <div
        style={{
          marginTop: 28,
          fontSize: 36,
          fontWeight: 500,
          color: theme.inkMuted,
          opacity: taglineProgress,
          transform: `translateY(${taglineY}px)`,
          letterSpacing: 1,
        }}
      >
        Your plans, finally in one place.
      </div>
    </AbsoluteFill>
  );
};
