export const INTRO_TIMING = {
  fps: 30,
  openingPause: 12,
  firstQuestionStart: 18,
  questionFieldStart: 54,
  escalationStart: 168,
  convergenceStart: 270,
  blackoutStart: 286,
  titleStart: 316,
  titleSettleStart: 350,
  outroStart: 380,
  totalFrames: 390,
} as const;

export const QUESTION_STARTS = [18, 54, 84, 116, 148, 180, 212, 242] as const;
