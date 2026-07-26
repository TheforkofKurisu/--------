import {INTRO_CONTENT} from "../content";
import {QUESTION_STARTS} from "../timing";
import {QUESTION_VISUALS} from "../styles";
import {QuestionFragment} from "./QuestionFragment";

type QuestionFieldProps = {
  frame: number;
};

export const QuestionField = ({frame}: QuestionFieldProps) => {
  return (
    <>
      {INTRO_CONTENT.questions.map((question, index) => {
        const visual = QUESTION_VISUALS[index];
        const start = QUESTION_STARTS[index];

        if (!visual || start === undefined) {
          return null;
        }

        return (
          <QuestionFragment
            key={question.text}
            question={question}
            visual={visual}
            start={start}
            frame={frame}
          />
        );
      })}
    </>
  );
};
