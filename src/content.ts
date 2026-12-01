export type LabAtmosphere = 'obsidian' | 'glacier' | 'rose'

export interface ProjectItem {
  id: string
  index: string
  name: string
  tagline: string
  statusLabel: string
  version?: string
  description: string
  tech: string[]
  repoUrl: string
  releaseUrl?: string
  preview?: { src: string; alt: string; width: number; height: number }
  featured?: boolean
}

export interface CapabilityTile {
  title: string
  note: string
}

export interface PrincipleItem {
  index: string
  title: string
  summary: string
}

export const atmospheres: { id: LabAtmosphere; label: string; dot: string }[] = [
  { id: 'obsidian', label: '曜石星空', dot: '#9ecbff' },
  { id: 'glacier', label: '海蓝晶石', dot: '#5fd0f3' },
  { id: 'rose', label: '暖玫瑰金', dot: '#e7b99a' },
]

export const labProfile = {
  brand: 'ZL AI LAB',
  owner: 'ZLongLab',
  siteUrl: 'https://zlonglab.github.io/',
  githubUrl: 'https://github.com/ZLongLab',
  issuesUrl: 'https://github.com/ZLongLab/SnapFlow/issues',
  eyebrow: 'ZL AI LAB · PERSONAL DIGITAL SPACE',
  heroLine1: '安静、顺手的',
  heroLine2: '个人数字工具实验室。',
  heroSubtitle: 'Building calm, local-first digital tools and refined interactive experiences.',
  heroDescription: '专注于本地优先的桌面效率软件、知识整理工作流与克制精致的交互设计。',
} as const

export const navItems = [
  { id: 'top', label: '概览' },
  { id: 'projects', label: '项目' },
  { id: 'principles', label: '理念' },
  { id: 'contact', label: '联系' },
] as const

export const flagshipCapabilities: CapabilityTile[] = [
  { title: '框选与标注', note: '支持画笔、箭头、文字和马赛克' },
  { title: '滚动长截图', note: '边滚动边预览拼接结果' },
  { title: '区域录屏', note: '导出 MP4，可选录制电脑声音' },
  { title: '桌面贴图', note: '将截图置顶，方便边看边操作' },
]

/**
 * 项目清单：后续新增项目只需在此数组追加对象即可自动展示。
 */
export const projects: ProjectItem[] = [
  {
    id: 'snapflow',
    index: '01',
    name: 'SnapFlow · 轻截录屏',
    tagline: 'Windows 本地截图与录屏工具',
    statusLabel: '持续迭代',
    version: 'v0.23.5',
    description:
      '按 Alt+S 框选屏幕，就能标注、滚动截长图或录制选区。截图可以复制、保存，也可以贴在桌面上随时查看。',
    tech: ['Python', 'PySide6', 'Windows'],
    repoUrl: 'https://github.com/ZLongLab/SnapFlow',
    releaseUrl: 'https://github.com/ZLongLab/SnapFlow/releases/latest',
    preview: {
      src: new URL('./assets/snapflow-preview.png', import.meta.url).href,
      alt: 'SnapFlow 实机截图，显示框选区域、标注工具栏及保存和复制按钮',
      width: 800,
      height: 254,
    },
    featured: true,
  },
  {
    id: 'zl-ai-lab-portal',
    index: '02',
    name: 'ZL AI LAB Portal',
    tagline: '实验室个人根站点与数字名片',
    statusLabel: '线上运行',
    version: 'v4.0',
    description: '基于 React、TypeScript 与轻量 Canvas 引擎构建的个人实验室门户，由 GitHub Actions 自动部署。',
    tech: ['TypeScript', 'React', 'Vite'],
    repoUrl: 'https://github.com/ZLongLab/zlonglab.github.io',
  },
  {
    id: 'my-web-archive',
    index: '03',
    name: '有间小站 · MyWeb',
    tagline: '早期个人网站源码与视觉档案',
    statusLabel: '版本档案',
    description: '记录早期个人网页结构与视觉样式探索的源码仓库，作为实验室设计演进的历史基线。',
    tech: ['JavaScript', 'HTML / CSS'],
    repoUrl: 'https://github.com/ZLongLab/MyWeb',
  },
]

export const principles: PrincipleItem[] = [
  {
    index: '01',
    title: '本地优先，掌控归己',
    summary: '核心能力优先在本地闭环完成，不依赖外部密钥，文件与数据始终掌握在自己手中。',
  },
  {
    index: '02',
    title: '复杂留给底层，轻盈留给界面',
    summary: '用克制的排版、细腻的玻璃层次与低噪音动效，让高频日常工具久看不累、顺手好用。',
  },
  {
    index: '03',
    title: '重要操作，确认后执行',
    summary: '覆盖文件前确认目标，保存和复制分别反馈结果。用回归测试检查这些日常流程。',
  },
]
