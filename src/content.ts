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
  issuesUrl: 'https://github.com/ZLongLab/DocumentAssistant/issues',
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
  { title: '本地全文检索', note: '毫秒定位文件名、正文与标签' },
  { title: '安全复制归档', note: '智能建议分类，源文件零破坏' },
  { title: '截图标注录屏', note: '画笔标注、滚动长图与区域录制' },
  { title: '多主题原生台', note: '毛玻璃质感与 234 项回归验证' },
]

/**
 * 项目清单：后续新增项目只需在此数组追加对象即可自动展示。
 */
export const projects: ProjectItem[] = [
  {
    id: 'document-assistant',
    index: '01',
    name: 'DocumentAssistant',
    tagline: 'Windows 本地文档管理、全文检索与截图标注工具',
    statusLabel: '持续迭代',
    version: 'v0.23.4',
    description:
      '把实验报告、课程资料和文献整理好，也把截图留在顺手的位置。在本地完成内容分类建议、复制归档与全文检索，并内置独立截图、原位画笔标注与区域录屏，全程无需 AI API。',
    tech: ['Python', 'Windows Native', 'Local-First', 'Zero API'],
    repoUrl: 'https://github.com/ZLongLab/DocumentAssistant',
    releaseUrl: 'https://github.com/ZLongLab/DocumentAssistant/releases/latest',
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
    title: '先建议后确认，可靠可验证',
    summary: '面对真实资料采用复制归档与重复校验，以自动化回归测试守护每一次版本迭代。',
  },
]
