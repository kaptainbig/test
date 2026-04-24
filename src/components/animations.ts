import { interpolate, spring, SpringConfig } from "remotion";

export const DEFAULT_SPRING: Partial<SpringConfig> = {
  damping: 14,
  mass: 0.8,
  stiffness: 120,
};

export const slideInUp = (
  frame: number,
  fps: number,
  delayFrames = 0,
  distance = 60
) => {
  const progress = spring({
    frame: frame - delayFrames,
    fps,
    config: DEFAULT_SPRING,
  });
  const translateY = interpolate(progress, [0, 1], [distance, 0]);
  return {
    opacity: progress,
    transform: `translateY(${translateY}px)`,
  };
};

export const fadeIn = (frame: number, fps: number, delayFrames = 0, durationFrames = 12) => {
  const opacity = interpolate(
    frame - delayFrames,
    [0, durationFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  return { opacity };
};

export const fadeOut = (
  frame: number,
  totalDuration: number,
  durationFrames = 10
) => {
  return interpolate(
    frame,
    [totalDuration - durationFrames, totalDuration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
};
