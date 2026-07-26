export type BrandFragmentKind = "question" | "keyword" | "english" | "symbol";

export type BrandFragment = {
  id: string;
  text: string;
  kind: BrandFragmentKind;
};

export const BRAND_CONTENT = {
  brandLine: "向问题深处",
  topicLabel: "本期主题",
  title: "人类为什么痴迷于故事？",
  fragments: [
    {id: "believe-stories", text: "为什么会相信故事？", kind: "question"},
    {id: "question-mark-near", text: "？", kind: "symbol"},
    {id: "story-english", text: "Story", kind: "english"},
    {id: "searching", text: "我们到底在寻找什么？", kind: "question"},
    {id: "fiction-sadness", text: "为什么会为虚构的人难过？", kind: "question"},
    {id: "reality", text: "什么是真实？", kind: "question"},
    {id: "reality-english", text: "Reality", kind: "english"},
    {id: "understanding", text: "什么是理解？", kind: "question"},
    {id: "meaning-source", text: "意义从哪里来？", kind: "question"},
    {id: "story-keyword", text: "故事", kind: "keyword"},
    {id: "truth-keyword", text: "真相", kind: "keyword"},
    {id: "loneliness-keyword", text: "孤独", kind: "keyword"},
    {id: "choice-keyword", text: "选择", kind: "keyword"},
    {id: "fate-keyword", text: "命运", kind: "keyword"},
    {id: "understand-each-other", text: "我们真的能理解彼此吗？", kind: "question"},
    {id: "memory-english", text: "Memory", kind: "english"},
    {id: "meaning-english", text: "Meaning", kind: "english"},
    {id: "question-mark-far", text: "？", kind: "symbol"},
    {id: "story-small", text: "故事", kind: "keyword"},
    {id: "reality-small", text: "Reality", kind: "english"},
  ] satisfies readonly BrandFragment[],
} as const;
