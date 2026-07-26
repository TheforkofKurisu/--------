# 修改日志

本文件记录项目中已经实际完成的修改。

日志用于帮助后续开发者和 Agent 了解工程演变、近期改动、验证情况和遗留问题。它不是任务计划，也不用于记录完整思考过程。

## 日志规则

1. 每次实际修改代码、资源、配置、工程结构或文档后，都必须增加日志。
2. 最新日志放在最上方，按照时间倒序排列。
3. 不得覆盖、删除或重写历史日志。
4. 发现旧日志有误时，应新增一条修正记录。
5. 只记录实际完成的内容，不得把计划写成结果。
6. 每条日志必须包含“完成”“涉及文件”“验证”“遗留”四部分。
7. 时间使用本地时间，格式为 `YYYY-MM-DD HH:mm`。
8. 标题应简短说明本次修改的核心内容。
9. 涉及文件必须使用相对于项目根目录的路径。
10. 没有遗留问题时，必须明确写“无”。

## 日志格式

复制以下模板，并将新记录添加在“项目日志”标题下方。

```md
## YYYY-MM-DD HH:mm — 简短标题

### 完成

- 说明本次实际完成的修改。
- 只记录已经落地的内容。

### 涉及文件

- `path/to/file`
- `path/to/another-file`

### 验证

- 说明执行了什么检查。
- 说明构建、预览、播放或导出结果。
- 未能执行的验证必须明确写出原因。

### 遗留

- 记录已知问题、未完成内容或后续注意事项。
- 没有则写“无”。
```

---

# 项目日志

## 2026-07-27 00:26 — 新增固定品牌片头 BrandIntro

### 完成

- 新增独立 `BrandIntro` Composition，不修改原有 `QuestionIntro` 的主体实现。
- 实现 10 秒、1920×1080、30 FPS 的固定品牌片头：黑场唤醒、空间化问题场、密度提升、镜头前掠过、中心收束、固定品牌短句和本期主题结尾。
- 使用程序化 SVG 射线、碎片、景深、模糊、遮罩、缩放和轻旋转建立黑底空间感，无外部图片依赖。
- 将固定品牌短句、主题和问题/关键词列表集中到 `brand-intro/content.ts`，将关键时间节点集中到 `brand-intro/timing.ts`。
- 增加 `npm run render:brand` 导出命令，生成 `renders/brand-intro.mp4`。
- 更新 README，并将新品牌片头写入当前 TASK，保留上一轮 MVP 任务作为历史完成记录。

### 涉及文件

- `package.json`
- `README.md`
- `src/Root.tsx`
- `src/compositions/brand-intro/BrandIntro.tsx`
- `src/compositions/brand-intro/content.ts`
- `src/compositions/brand-intro/timing.ts`
- `src/compositions/brand-intro/styles.ts`
- `src/compositions/brand-intro/components/BrandAtmosphere.tsx`
- `src/compositions/brand-intro/components/BrandFragment.tsx`
- `src/compositions/brand-intro/components/BrandField.tsx`
- `src/compositions/brand-intro/components/BrandAnchor.tsx`
- `src/compositions/brand-intro/components/BrandTitle.tsx`
- `renders/brand-intro.mp4`
- `文档/TASK.md`
- `文档/CHANGELOG.md`

### 验证

- `npm run typecheck` 通过。
- `npx remotion compositions` 成功列出 `BrandIntro`：1920×1080、30 FPS、300 帧/10 秒；原有 `QuestionIntro` 仍可用。
- Remotion Studio 已启动并检查 0、20、60、130、180、215、245、260、280、299 帧，覆盖唤醒、问题场、密度、收束、品牌和主题阶段。
- Studio 完整播放检查已执行，浏览器控制台和页面错误检查无输出。
- `npm run render:brand` 成功导出 MP4，无致命错误。
- `ffprobe` 核对导出视频为 H.264、1920×1080、30 FPS、300 帧、10 秒。
- `ffplay -autoexit -nodisp` 完成实际播放，`ffmpeg -f null -` 全量解码无错误。
- 已抽取导出文件的 0 秒、2 秒、6 秒、8.3 秒和 9.5 秒画面，与 Studio 检查结果一致。

### 遗留

- 当前版本为无声品牌片头，没有正式音乐或音效。
- 中文字体使用本机字体回退，跨机器渲染时建议补充并固定本地字体文件。
- 当前本期主题仍为示例标题，需要每期在 `brand-intro/content.ts` 中替换。

## 2026-07-26 18:11 — 完成 Remotion MVP 与 QuestionIntro 片头

### 完成

- 从空工程初始化 Remotion 4、React 19 和 TypeScript 5.9 工程。
- 建立 `src/Root.tsx`、`src/compositions/`、`src/shared/`、`public/assets/` 和 `renders/` 基础结构。
- 注册 `QuestionIntro` Composition，规格为 1920×1080、30 FPS、390 帧/13 秒。
- 完成无声片头 MVP：黑场开头、首次提问、多个不同运动/景深的问题场、密度提升、失焦收束和最终标题“人类为什么痴迷于故事？”。
- 将片头文案、主要时间节点、视觉常量和局部组件分离，便于后续低侵入修改。
- 增加 Studio、类型检查和 MP4 导出脚本，并创建项目运行说明。
- 固定 TypeScript 为 5.9.3，解决 Remotion bundler 与 TypeScript 7 配置 API 不兼容的问题。
- 导出实际文件 `renders/question-intro.mp4`。
- 修正 `TASK.md` 中最终标题示例的历史排版残留，保持任务目标文本明确一致。
- 在最终复核后将 `TASK.md` 状态更新为“已完成”，并记录全部验收项已满足。

### 涉及文件

- `package.json`
- `package-lock.json`
- `tsconfig.json`
- `.gitignore`
- `README.md`
- `src/index.ts`
- `src/Root.tsx`
- `src/compositions/question-intro/QuestionIntro.tsx`
- `src/compositions/question-intro/content.ts`
- `src/compositions/question-intro/timing.ts`
- `src/compositions/question-intro/styles.ts`
- `src/compositions/question-intro/components/Atmosphere.tsx`
- `src/compositions/question-intro/components/QuestionField.tsx`
- `src/compositions/question-intro/components/QuestionFragment.tsx`
- `src/compositions/question-intro/components/TitleCard.tsx`
- `src/shared/animation/mapping.ts`
- `public/assets/fonts/.gitkeep`
- `renders/question-intro.mp4`
- `文档/TASK.md`
- `文档/CHANGELOG.md`

### 验证

- `npm install` 成功，依赖审计无漏洞。
- `npm run typecheck` 通过。
- `npx remotion compositions` 成功列出 `QuestionIntro`：1920×1080、30 FPS、390 帧/13 秒。
- Remotion Studio 已在本地启动，已检查开头、首个问题、问题场、收束黑场、标题和结尾关键帧，并拖动时间轴检查画面稳定性。
- Studio 完整播放检查已执行，浏览器控制台和页面错误检查无输出。
- `npm run render:intro` 成功导出 MP4，无致命错误。
- `ffprobe` 核对导出视频为 H.264、1920×1080、30 FPS、390 帧、13 秒。
- `ffplay -autoexit -nodisp` 完成实际播放，`ffmpeg -f null -` 全量解码无错误。
- 已抽取导出文件的开头、问题场、黑场和标题帧进行画面对照，未发现丢字、素材加载失败或与 Studio 的重大差异。

### 遗留

- 当前版本为无声片头，没有正式音乐或音效。
- 中文字体使用本机字体回退，跨机器渲染时建议补充并固定本地字体文件。
- 当前只提供单个片头和固定导出命令，不包含云端渲染、批量导出或参数面板。

## 2026-07-26 16:30 — 建立项目基础管理文档

### 完成

- 创建项目长期愿景文档，明确工程定位、核心原则和长期方向。
- 创建 Agent 工作规则，规定任务读取、修改、验证和日志流程。
- 创建修改日志文档并定义统一日志格式。
- 明确本工程是动画制作底座，不负责内置 AI、视觉设计或自动生成。
- 明确统一的是工程规范，而不是动画视觉模板。

### 涉及文件

- `VISION.md`
- `AGENTS.md`
- `CHANGELOG.md`

### 验证

- 已检查三份文档的职责边界。
- 已确认文档之间不存在明显重复或职责冲突。
- 当前仅为文档建立，尚未进行代码构建或动画导出验证。

### 遗留

- 尚未创建当前任务施工文档 `TASK.md`。
- 尚未开始 Remotion 工程搭建和片头动画实现。
