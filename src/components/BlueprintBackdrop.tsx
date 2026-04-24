import { AbsoluteFill, useCurrentFrame } from "remotion";

/**
 * Faint architectural grid backdrop inspired by the Planbase
 * landing page hero. Slowly drifts for subtle motion.
 */
export const BlueprintBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const offset = (frame * 0.3) % 120;

  return (
    <>
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(rgba(26, 26, 26, 0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(26, 26, 26, 0.06) 1px, transparent 1px)
          `,
          backgroundSize: "120px 120px",
          backgroundPosition: `${offset}px ${offset}px`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(rgba(26, 26, 26, 0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(26, 26, 26, 0.035) 1px, transparent 1px)
          `,
          backgroundSize: "24px 24px",
          backgroundPosition: `${offset / 5}px ${offset / 5}px`,
        }}
      />
    </>
  );
};
