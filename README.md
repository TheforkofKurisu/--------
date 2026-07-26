# 视频素材生成平台

这是一个基于 Remotion 的动画工程 MVP，用来制作可独立维护、可在 Studio 中预览并可导出 MP4 的片头和概念视觉段落。

## 技术栈

- Remotion 4
- React 19
- TypeScript 5.9
- CSS、SVG/CSS 程序化视觉

## 环境要求

- Node.js 18 或更高版本
- npm
- 能够运行 Chromium Headless Shell 的本地环境

片头未绑定远程字体。当前使用系统字体回退：`Noto Sans SC`、`Source Han Sans SC`、`Microsoft YaHei`、`PingFang SC`，再回退到系统无衬线字体。若后续提供字体文件，可放入 `public/assets/fonts/` 并在片头样式中调整字体栈。

## 安装

```bash
npm install
```

## 启动 Studio

```bash
npm run dev
```

启动后在 Remotion Studio 左侧选择 `QuestionIntro`。Studio 支持播放、暂停、拖动时间轴、逐帧检查和全屏预览。

## 导出片头 MP4

固定品牌片头：

```bash
npm run render:brand
```

输出文件为 `renders/brand-intro.mp4`，规格为 1920×1080、30 FPS、10 秒。

上一版问题片头：

```bash
npm run render:intro
```

输出文件为 `renders/question-intro.mp4`，规格为 1920×1080、30 FPS、13 秒、H.264。

## 类型检查

```bash
npm run typecheck
```

## 新增动画

1. 在 `src/compositions/` 下为新动画建立独立目录。
2. 将主体 Composition、文案、时间结构和局部组件放在该目录内。
3. 在 `src/Root.tsx` 增加一个新的 `<Composition />` 注册项，并给出清晰的 `id`、尺寸、帧率和时长。
4. 在 `package.json` 中为稳定的导出入口增加脚本。

## 当前 Composition

- `BrandIntro`：10 秒固定品牌片头，前段建立空间化问题场，中段高速聚焦，最后显示固定品牌短句“向问题深处”和本期主题。
- `QuestionIntro`：13 秒无声片头，表达一组问题从黑暗中浮现、聚集、退去，最后收束到“人类为什么痴迷于故事？”。

## 已知限制

- 当前版本不包含正式音乐、音效或外部图片/视频素材。
- 中文字体依赖本机可用字体回退；跨机器渲染时建议提供并固定本地字体文件。
- 当前只提供单个片头和固定导出命令，不包含参数面板、云端渲染或批量导出系统。
