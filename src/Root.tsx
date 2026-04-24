import { Composition } from "remotion";
import { PlanbaseTrailer, FPS, DURATION_IN_FRAMES } from "./PlanbaseTrailer";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="PlanbaseTrailer"
        component={PlanbaseTrailer}
        durationInFrames={DURATION_IN_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
