import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { atmospheres } from '../content'
import type { LabAtmosphere, ProjectItem } from '../content'
import { AuroraPrismStage } from './AuroraPrismStage'

interface HeroShowcaseProps {
  atmosphere: LabAtmosphere
  running: boolean
  onAtmosphereChange: (next: LabAtmosphere) => void
  featuredProject: ProjectItem
}

const DIAL_TICKS = Array.from({ length: 24 }, (_, i) => i)

/**
 * Interactive real-time liquid silk aurora & smoked-obsidian glass medallion centerpiece.
 * Pointer gently flows the background silk and glass sheen while keeping the center
 * medallion and sculpted ZL crest completely steady.
 */
export function HeroShowcase({ atmosphere, running, onAtmosphereChange, featuredProject }: HeroShowcaseProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 })

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !stageRef.current || !running) return
    const rect = stageRef.current.getBoundingClientRect()
    const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
    const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height))
    setPointer({ x: px, y: py })
    stageRef.current.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`)
    stageRef.current.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`)
  }

  const handleLeave = () => {
    setPointer({ x: 0.5, y: 0.5 })
    if (!stageRef.current) return
    stageRef.current.style.setProperty('--gx', '50%')
    stageRef.current.style.setProperty('--gy', '50%')
  }

  return (
    <div
      ref={stageRef}
      className="crystal-stage"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {/* Top floating atmosphere switcher pill */}
      <div className="stage-top-bar">
        <div className="atmosphere-switcher" role="group" aria-label="切换页面光影氛围">
          {atmospheres.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`atmo-btn ${atmosphere === item.id ? 'is-active' : ''}`}
              onClick={() => onAtmosphereChange(item.id)}
              aria-pressed={atmosphere === item.id}
            >
              <i style={{ background: item.dot }} aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Real-Time Liquid Silk & Smoked Obsidian Glass Medallion Frame */}
      <div className="crystal-vessel">
        <div className="crystal-aura" aria-hidden="true" />

        <div className="crystal-frame">
          <AuroraPrismStage atmosphere={atmosphere} running={running} pointer={pointer} />
          <div className="crystal-sheen" aria-hidden="true" />

          {/* Rock-steady luxury watch-dial bezel & sculpted ZL AI LAB crest */}
          <div className="lens-crest" aria-hidden="true">
            <svg viewBox="0 0 180 180" fill="none" className="crest-dial-svg">
              <circle cx="90" cy="90" r="82" stroke="rgba(255,255,255,0.14)" strokeWidth="0.75" />
              {DIAL_TICKS.map((i) => {
                const major = i % 6 === 0
                return (
                  <line
                    key={i}
                    x1="90"
                    y1={major ? '11' : '14'}
                    x2="90"
                    y2="19"
                    stroke={major ? 'var(--accent-secondary)' : 'rgba(255,255,255,0.28)'}
                    strokeWidth={major ? '1.35' : '0.8'}
                    strokeLinecap="round"
                    transform={`rotate(${i * 15} 90 90)`}
                  />
                )
              })}
            </svg>
            <div className="crest-wordmark">
              <span className="crest-letters">ZL</span>
              <i className="crest-rule" />
              <span className="crest-sub">AI LAB</span>
            </div>
          </div>
        </div>

        {/* Floating liquid-glass status badge (top-right) */}
        <div className="float-badge float-badge-tr" aria-hidden="true">
          <Sparkles size={13} />
          <span>Local-First · 0 API</span>
        </div>

        {/* Floating clickable product dock (bottom-left) */}
        <a
          href={featuredProject.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="float-dock"
        >
          <span className="float-dock-dot" aria-hidden="true" />
          <div className="float-dock-copy">
            <strong>{featuredProject.name}</strong>
            {featuredProject.version && <span>{featuredProject.version}</span>}
          </div>
          <span className="float-dock-arrow" aria-hidden="true">
            <ArrowUpRight size={15} />
          </span>
        </a>
      </div>
    </div>
  )
}
