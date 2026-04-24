import { AbsoluteFill, useCurrentFrame } from "remotion";

export const BackgroundGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const offset = (frame * 0.4) % 80;

  return (
    <AbsoluteFill
      style={{
        opacity: 0.18,
        backgroundImage: `
          linear-gradient(rgba(99, 140, 255, 0.25) 1px, transparent 1px),
          linear-gradient(90deg, rgba(99, 140, 255, 0.25) 1px, transparent 1px)
        `,
        backgroundSize: "80px 80px",
        backgroundPosition: `${offset}px ${offset}px`,
        maskImage:
          "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        WebkitMaskImage:
          "radial-gradient(ellipse at center, black 30%, transparent 80%)",
      }}
    />
  );
};
