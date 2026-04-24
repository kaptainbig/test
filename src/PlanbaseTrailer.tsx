import { AbsoluteFill, Sequence } from "remotion";
import { IntroLogo } from "./scenes/IntroLogo";
import { ProblemScene } from "./scenes/ProblemScene";
import { FeaturesScene } from "./scenes/FeaturesScene";
import { ProductMockScene } from "./scenes/ProductMockScene";
import { BenefitsScene } from "./scenes/BenefitsScene";
import { CallToAction } from "./scenes/CallToAction";
import { BackgroundGrid } from "./components/BackgroundGrid";

export const FPS = 30;
export const DURATION_IN_FRAMES = 60 * FPS; // 60s

// Scene timing (in frames, 30fps)
const SCENES = {
  intro: { from: 0, duration: 4 * FPS }, // 0-4s
  problem: { from: 4 * FPS, duration: 6 * FPS }, // 4-10s
  features: { from: 10 * FPS, duration: 14 * FPS }, // 10-24s
  product: { from: 24 * FPS, duration: 14 * FPS }, // 24-38s
  benefits: { from: 38 * FPS, duration: 12 * FPS }, // 38-50s
  cta: { from: 50 * FPS, duration: 10 * FPS }, // 50-60s
};

export const PlanbaseTrailer: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 0%, #1a1f3a 0%, #0a0d1f 60%, #05070f 100%)",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", sans-serif',
        overflow: "hidden",
      }}
    >
      <BackgroundGrid />

      <Sequence from={SCENES.intro.from} durationInFrames={SCENES.intro.duration}>
        <IntroLogo />
      </Sequence>

      <Sequence
        from={SCENES.problem.from}
        durationInFrames={SCENES.problem.duration}
      >
        <ProblemScene />
      </Sequence>

      <Sequence
        from={SCENES.features.from}
        durationInFrames={SCENES.features.duration}
      >
        <FeaturesScene />
      </Sequence>

      <Sequence
        from={SCENES.product.from}
        durationInFrames={SCENES.product.duration}
      >
        <ProductMockScene />
      </Sequence>

      <Sequence
        from={SCENES.benefits.from}
        durationInFrames={SCENES.benefits.duration}
      >
        <BenefitsScene />
      </Sequence>

      <Sequence from={SCENES.cta.from} durationInFrames={SCENES.cta.duration}>
        <CallToAction />
      </Sequence>
    </AbsoluteFill>
  );
};
