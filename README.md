# ZL AI LAB

**Building calm, local-first digital tools and refined interactive experiences.**

ZLongLab 的个人数字实验室根站点：聚焦本地优先的桌面效率软件、知识整理与克制精致的交互体验。

网站：https://zlonglab.github.io/

## 开发

需要 Node.js 24（最低 22.12）。

```sh
npm ci
npm run dev
```

```sh
npm run build
npm run preview
```

技术栈：React 19、TypeScript、Tailwind CSS、Vite、Lucide Icons 与轻量 HTML5 Canvas 背景引擎。

## 页面结构

- **首屏（Hero + 玻璃质感主视觉）**：清晰定位品牌与核心方向，右侧为多层毛玻璃轨道艺术装置，支持一键切换「曜石星空 / 海蓝晶石 / 暖玫瑰金」三种氛围主题。
- **开源项目（Projects）**：突出展示主力工具 `DocumentAssistant` 的核心能力与源码/下载入口，下方以清爽双列呈现实验室站点与档案项目。
- **实验室理念与联系（Philosophy & Connect）**：精炼呈现三大工程原则与轻量联系条，兼顾美观与阅读轻盈感。

## 后续如何新增项目

只需编辑 `src/content.ts` 中的 `projects` 数组并追加新项目对象即可自动展示。

## 自动部署

推送到 `main` 后，`.github/workflows/pages.yml` 自动执行 `npm ci`、`npm run build` 并将 `dist` 发布到 GitHub Pages。
