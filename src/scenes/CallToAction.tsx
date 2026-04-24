import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Logo } from "../components/Logo";
import { theme } from "../components/theme";

export const CallToAction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoProgress = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.9, stiffness: 130 },
  });
  const logoScale = interpolate(logoProgress, [0, 1], [0.5, 1]);

  const headlineProgress = spring({
    frame: frame - 10,
    fps,
    config: { damping: 16, mass: 0.8, stiffness: 110 },
  });
  const headlineY = interpolate(headlineProgress, [0, 1], [40, 0]);

  const urlProgress = spring({
    frame: frame - 22,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 120 },
  });
  const urlY = interpolate(urlProgress, [0, 1], [30, 0]);

  const buttonProgress = spring({
    frame: frame - 36,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 130 },
  });
  const buttonScale = interpolate(buttonProgress, [0, 1], [0.85, 1]);

  // subtle pulse on the button
  const pulse = 1 + Math.sin(frame / 8) * 0.02;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 60px",
      }}
    >
      <div
        style={{
          transform: `scale(${logoScale})`,
          opacity: logoProgress,
          filter: `drop-shadow(0 20px 50px ${theme.brandDeep}88)`,
          marginBottom: 50,
        }}
      >
        <Logo size={200} />
      </div>

      <div
        style={{
          opacity: headlineProgress,
          transform: `translateY(${headlineY}px)`,
          fontSize: 112,
          fontWeight: 800,
          color: theme.ink,
          letterSpacing: -3,
          textAlign: "center",
          lineHeight: 1,
          marginBottom: 28,
        }}
      >
        Start planning
        <br />
        smarter.
      </div>

      <div
        style={{
          opacity: urlProgress,
          transform: `translateY(${urlY}px)`,
          fontSize: 44,
          fontWeight: 600,
          color: theme.inkMuted,
          marginBottom: 60,
          letterSpacing: 1,
        }}
      >
        planbase.app
      </div>

      <div
        style={{
          opacity: buttonProgress,
          transform: `scale(${buttonScale * pulse})`,
          padding: "34px 64px",
          borderRadius: 999,
          background: `linear-gradient(135deg, ${theme.brandBright}, ${theme.brandDeep})`,
          color: theme.ink,
          fontSize: 44,
          fontWeight: 700,
          letterSpacing: 0.5,
          boxShadow: `0 20px 50px ${theme.brandDeep}88, 0 0 60px ${theme.brandBright}44`,
        }}
      >
        Try it free →
      </div>
    </AbsoluteFill>
  );
};
