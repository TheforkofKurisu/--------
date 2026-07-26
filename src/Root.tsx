import {Composition} from "remotion";
import {BrandIntro} from "./compositions/brand-intro/BrandIntro";
import {BRAND_INTRO_TIMING} from "./compositions/brand-intro/timing";
import {QuestionIntro} from "./compositions/question-intro/QuestionIntro";
import {INTRO_TIMING} from "./compositions/question-intro/timing";

export const Root = () => {
  return (
    <>
      <Composition
        id="BrandIntro"
        component={BrandIntro}
        durationInFrames={BRAND_INTRO_TIMING.totalFrames}
        fps={BRAND_INTRO_TIMING.fps}
        width={1920}
        height={1080}
      />
      <Composition
        id="QuestionIntro"
        component={QuestionIntro}
        durationInFrames={INTRO_TIMING.totalFrames}
        fps={INTRO_TIMING.fps}
        width={1920}
        height={1080}
      />
    </>
  );
};
