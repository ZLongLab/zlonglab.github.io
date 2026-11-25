import { useEffect, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Camera,
  Check,
  Compass,
  Copy,
  Download,
  FileSearch,
  FolderCheck,
  Github,
  Globe,
  History,
  Layers,
  Menu,
  MessageSquare,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import {
  flagshipCapabilities,
  labProfile,
  navItems,
  principles,
  projects,
} from './content'
import type { LabAtmosphere } from './content'
import { AmbientCanvas } from './components/AmbientCanvas'
import { HeroShowcase } from './components/HeroShowcase'
import { SpotlightCard } from './components/SpotlightCard'

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <rect x="1" y="1" width="38" height="38" rx="11" fill="rgba(255,255,255,0.03)" stroke="url(#brand-ring)" strokeOpacity="0.45" />
        <path
          d="M10 13h11L10.5 27h11M25 13v14h6.5"
          stroke="url(#brand-grad)"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="30.5" cy="11.5" r="1.8" fill="var(--accent-secondary)" />
        <defs>
          <linearGradient id="brand-ring" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--accent-primary)" />
            <stop offset="1" stopColor="var(--accent-secondary)" />
          </linearGradient>
          <linearGradient id="brand-grad" x1="8" y1="10" x2="32" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="0.55" stopColor="var(--accent-primary)" />
            <stop offset="1" stopColor="var(--accent-secondary)" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  )
}

function SectionDivider() {
  return (
    <div className="container">
      <div className="prism-divider" aria-hidden="true">
        <span />
        <i>✦</i>
        <span />
      </div>
    </div>
  )
}

const capabilityIcons = [FileSearch, FolderCheck, Camera, Sparkles]
const principleIcons = [ShieldCheck, Layers, Compass]
const secondaryIcons = [Globe, History]

export default function App() {
  const [atmosphere, setAtmosphere] = useState<LabAtmosphere>('obsidian')
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible, setVisible] = useState(!document.hidden)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeNav, setActiveNav] = useState<string>('top')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMediaChange = () => setReduced(media.matches)
    const onVisibility = () => setVisible(!document.hidden)
    media.addEventListener('change', onMediaChange)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      media.removeEventListener('change', onMediaChange)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  // Lightweight scroll-spy for header active capsule
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (y < 260) {
        setActiveNav('top')
        return
      }
      const ids = ['contact', 'principles', 'projects']
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= window.innerHeight * 0.48) {
          setActiveNav(id)
          return
        }
      }
      setActiveNav('top')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const motionRunning = !paused && !reduced && visible
  const featuredProject = projects.find((p) => p.featured) ?? projects[0]
  const secondaryProjects = projects.filter((p) => !p.featured)

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(labProfile.siteUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className={`lab-root ${motionRunning ? '' : 'motion-paused'}`} data-atmosphere={atmosphere}>
      <a href="#projects" className="skip-link">
        跳到项目
      </a>

      {/* Painterly Volumetric Aurora Canvas + Hairline Grid */}
      <div className="ambient-layer" aria-hidden="true">
        <AmbientCanvas running={motionRunning} atmosphere={atmosphere} />
        <div className="aurora-mesh-blobs" />
        <div className="arch-grid-overlay" />
        <div className="ambient-vignette" />
      </div>

      {/* Refined Floating Glass Header */}
      <header className="site-header">
        <div className="header-aurora-glow" aria-hidden="true" />
        <div className="site-header-inner">
          <a href="#top" className="brand-link" aria-label="ZL AI LAB 首页">
            <BrandMark />
            <span className="brand-lockup">
              <span className="brand-name">
                ZL AI <em>LAB</em>
              </span>
              <span className="brand-meta">DIGITAL CRAFT · 2026</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="主导航">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeNav === item.id ? 'is-active' : ''}`}
              >
                {activeNav === item.id && <i className="nav-active-dot" aria-hidden="true" />}
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="motion-pill"
              onClick={() => setPaused((prev) => !prev)}
              disabled={reduced}
              aria-pressed={paused}
              aria-label={paused ? '开启动态背景' : '暂停动态背景'}
              title={reduced ? '系统已启用减少动态效果' : paused ? '开启动态背景' : '暂停动态背景'}
            >
              {paused || reduced ? <Play size={13} /> : <Pause size={13} />}
              <span className="motion-pill-label">{reduced ? '减弱动效' : paused ? '已暂停' : '光影开'}</span>
            </button>

            <a
              href={labProfile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="github-pill"
            >
              <Github size={14} />
              <span>GitHub</span>
              <ArrowUpRight size={13} />
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? '关闭导航菜单' : '打开导航菜单'}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        <div className="header-prism-line" aria-hidden="true" />

        {mobileMenuOpen && (
          <nav className="mobile-nav-drawer" aria-label="移动端导航">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-nav-link ${activeNav === item.id ? 'is-active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>{item.label}</span>
                <ArrowDownRight size={14} />
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top" className="lab-main">
        {/* SECTION 1: LUMINOUS HERO WITH FLOATING 3D CRYSTAL ARTWORK */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow-pill">
                <i aria-hidden="true" />
                <span>{labProfile.eyebrow}</span>
              </div>

              <h1 className="hero-title">
                <span>{labProfile.heroLine1}</span>
                <span className="hero-title-accent">{labProfile.heroLine2}</span>
              </h1>

              <p className="hero-en">{labProfile.heroSubtitle}</p>
              <p className="hero-desc">{labProfile.heroDescription}</p>

              <div className="hero-cta">
                <a href="#projects" className="btn-primary">
                  <span>探索实验室项目</span>
                  <ArrowDownRight size={16} />
                </a>
                <a
                  href={featuredProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <span>DocumentAssistant</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <HeroShowcase
                atmosphere={atmosphere}
                running={motionRunning}
                onAtmosphereChange={setAtmosphere}
                featuredHref={featuredProject.repoUrl}
              />
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* SECTION 2: SELECTED PROJECTS WITH LUMINOUS MATERIAL DEPTH */}
        <section id="projects" className="content-section">
          <div className="container">
            <div className="section-head">
              <span className="section-kicker">01 / PROJECTS</span>
              <h2>开源与实验项目</h2>
            </div>

            {/* Flagship Spotlight Card */}
            <SpotlightCard accent="glacier" className="flagship-card">
              <div className="flagship-aurora-wash" aria-hidden="true" />
              <div className="flagship-grid">
                <div className="flagship-main">
                  <div className="meta-row">
                    <span className="status-pill">
                      <i />
                      {featuredProject.statusLabel}
                    </span>
                    {featuredProject.version && <span className="mono-pill">{featuredProject.version}</span>}
                  </div>

                  <h3>{featuredProject.name}</h3>
                  <p className="card-tagline">{featuredProject.tagline}</p>
                  <p className="card-desc">{featuredProject.description}</p>

                  <div className="tag-row">
                    {featuredProject.tech.map((t) => (
                      <span key={t} className="tag-item">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="action-row">
                    <a
                      href={featuredProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      <Github size={15} />
                      <span>查看源码</span>
                      <ArrowUpRight size={15} />
                    </a>
                    {featuredProject.releaseUrl && (
                      <a
                        href={featuredProject.releaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                      >
                        <Download size={15} />
                        <span>下载 Windows 版</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Rich Visual Product Stage + 2x2 Luminous Capability Tiles */}
                <div className="flagship-visual-col">
                  {/* Stylized Orbit Desktop Glass Preview */}
                  <div className="orbit-preview-card" aria-hidden="true">
                    <div className="orbit-preview-bar">
                      <span className="op-dots">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="op-title">Orbit Workspace · Local Library</span>
                      <span className="op-badge">9 ms</span>
                    </div>
                    <div className="orbit-preview-body">
                      <div className="op-sidebar">
                        <span className="op-nav-pill is-lit" />
                        <span className="op-nav-pill" />
                        <span className="op-nav-pill" />
                      </div>
                      <div className="op-cards">
                        <div className="op-doc-tile is-featured">
                          <span className="op-doc-tag">PDF</span>
                          <i className="op-line w-70" />
                          <i className="op-line w-45" />
                        </div>
                        <div className="op-doc-tile">
                          <span className="op-doc-tag is-warm">CAP</span>
                          <i className="op-line w-60" />
                          <i className="op-line w-40" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="cap-grid">
                    {flagshipCapabilities.map((cap, i) => {
                      const Icon = capabilityIcons[i] ?? Sparkles
                      return (
                        <div key={cap.title} className={`cap-tile cap-tone-${i % 2}`}>
                          <span className="cap-icon" aria-hidden="true">
                            <Icon size={16} />
                          </span>
                          <strong>{cap.title}</strong>
                          <span>{cap.note}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </SpotlightCard>

            {/* Secondary Colored-Wash Project Grid */}
            <div className="secondary-grid">
              {secondaryProjects.map((project, idx) => {
                const Icon = secondaryIcons[idx] ?? Globe
                return (
                  <SpotlightCard
                    key={project.id}
                    accent={idx % 2 === 0 ? 'glacier' : 'champagne'}
                    className={`secondary-card secondary-tone-${idx % 2}`}
                  >
                    <div className="secondary-top">
                      <span className="jewel-badge" aria-hidden="true">
                        <Icon size={16} />
                      </span>
                      <span className="secondary-index">{project.index}</span>
                      <span className="mono-pill">{project.statusLabel}</span>
                      {project.version && <span className="mono-pill">{project.version}</span>}
                    </div>
                    <h3>{project.name}</h3>
                    <p className="card-desc">{project.description}</p>
                    <div className="secondary-foot">
                      <div className="tag-row-compact">
                        {project.tech.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-link"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </SpotlightCard>
                )
              })}
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* SECTION 3: JEWEL-TONED PRINCIPLES + AURORA CONNECT BANNER */}
        <section id="principles" className="content-section">
          <div className="container">
            <div className="section-head">
              <span className="section-kicker">02 / PHILOSOPHY</span>
              <h2>实验室理念</h2>
            </div>

            <div className="principles-grid">
              {principles.map((item, idx) => {
                const Icon = principleIcons[idx] ?? Sparkles
                return (
                  <SpotlightCard
                    key={item.index}
                    accent={idx === 1 ? 'champagne' : 'glacier'}
                    className={`principle-card principle-tone-${idx}`}
                  >
                    <div className="principle-top">
                      <span className="jewel-orb" aria-hidden="true">
                        <Icon size={17} />
                      </span>
                      <span className="principle-num">{item.index}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                  </SpotlightCard>
                )
              })}
            </div>

            {/* Cinematic Aurora Glass Connect Banner */}
            <div id="contact" className="connect-strip">
              <div className="connect-aurora" aria-hidden="true" />
              <div className="connect-text">
                <span className="connect-kicker">CONNECT · OPEN SOURCE</span>
                <h3>保持联系，欢迎交流想法与反馈</h3>
                <p>在 GitHub 关注实验室进展，或为 DocumentAssistant 提交改进建议。</p>
              </div>

              <div className="connect-actions">
                <a
                  href={labProfile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="connect-btn is-featured"
                >
                  <Github size={15} />
                  <span>@ZLongLab</span>
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href={labProfile.issuesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="connect-btn"
                >
                  <MessageSquare size={15} />
                  <span>产品反馈</span>
                  <ArrowUpRight size={14} />
                </a>
                <button type="button" className="connect-btn" onClick={handleCopyUrl}>
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? '已复制链接' : '复制网址'}</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span className="footer-copy">© 2026 ZL AI LAB · ZLongLab</span>
          <div className="footer-links">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
            <a href={labProfile.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
