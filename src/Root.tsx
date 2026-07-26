import {Composition} from "remotion";
import {QuestionIntro} from "./compositions/question-intro/QuestionIntro";
import {INTRO_TIMING} from "./compositions/question-intro/timing";

export const Root = () => {
  return (
    <>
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
