export type QuestionMood =
  | "anchor"
  | "rise"
  | "glide"
  | "slice"
  | "drift"
  | "echo"
  | "flicker"
  | "rush";

export type IntroQuestion = {
  text: string;
  mood: QuestionMood;
};

export const INTRO_CONTENT = {
  questions: [
    {text: "故事里，人到底在寻找什么？", mood: "anchor"},
    {text: "人生的意义是什么？", mood: "rise"},
    {text: "人为什么会孤独？", mood: "glide"},
    {text: "我们真的能理解彼此吗？", mood: "slice"},
    {text: "什么才算自由？", mood: "drift"},
    {text: "正确答案真的存在吗？", mood: "flicker"},
    {text: "爱究竟是什么？", mood: "echo"},
    {text: "科学能够解释一切吗？", mood: "rush"},
  ] satisfies readonly IntroQuestion[],
  title: "人类为什么痴迷于故事？",
  kicker: "一个关于故事的追问",
  subtitle: "我们用故事理解世界，也用故事理解自己。",
} as const;
