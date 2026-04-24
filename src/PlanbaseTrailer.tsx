import { AbsoluteFill, Sequence } from "remotion";
import { IntroLogo } from "./scenes/IntroLogo";
import { ProblemScene } from "./scenes/ProblemScene";
import { FeaturesScene } from "./scenes/FeaturesScene";
import { ProductMockScene } from "./scenes/ProductMockScene";
import { BenefitsScene } from "./scenes/BenefitsScene";
import { CallToAction } from "./scenes/CallToAction";
import { BlueprintBackdrop } from "./components/BlueprintBackdrop";
import { fontFamily, theme } from "./components/theme";

export const FPS = 30;
export const DURATION_IN_FRAMES = 60 * FPS; // 60s

const SCENES = {
  intro: { from: 0, duration: 4 * FPS },
  problem: { from: 4 * FPS, duration: 6 * FPS },
  features: { from: 10 * FPS, duration: 14 * FPS },
  product: { from: 24 * FPS, duration: 14 * FPS },
  benefits: { from: 38 * FPS, duration: 12 * FPS },
  cta: { from: 50 * FPS, duration: 10 * FPS },
};

export const PlanbaseTrailer: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: theme.bg,
        fontFamily,
        color: theme.ink,
        overflow: "hidden",
      }}
    >
      <BlueprintBackdrop />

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
