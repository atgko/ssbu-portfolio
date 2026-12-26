import { useState, useEffect } from 'react'
import type { ReactElement } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { StarsBackground } from '../components/StarsBackground/StarsBackground.tsx'
import { audioManager } from '../audio/audioManager.ts'
import { SoundToggle } from '../components/SoundToggle/SoundToggle.tsx'
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, SKILL_GROUPS } from '../data/resume.ts'
import styles from './Resume.module.css'

type SectionId = 'experience' | 'education' | 'certifications' | 'skills'

interface VaultSection {
  id: SectionId
  label: string
  icon: string
  color: string
  count: number
}

const VAULT_SECTIONS: VaultSection[] = [
  { id: 'experience',     label: 'Experience',     icon: '⚔',  color: '#2a78ff', count: EXPERIENCE.length },
  { id: 'education',      label: 'Education',      icon: '◎', color: '#22aa55', count: EDUCATION.length },
  { id: 'certifications', label: 'Certifications', icon: '★',  color: '#f5c518', count: CERTIFICATIONS.length },
  { id: 'skills',         label: 'Skills',         icon: '◈',  color: '#d4377d', count: SKILL_GROUPS.length },
]

function ExperienceSection() {
  return (
    <div className={styles.sectionContent}>
      {EXPERIENCE.map((item, i) => (
        <motion.div
          key={item.id}
          className={styles.expCard}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.07, duration: 0.22 }}
        >
          <div className={styles.expCardAccent} style={{ background: item.color }} />
          <div className={styles.expCardBody}>
            <div className={styles.expCardTop}>
              <div className={styles.expCardLeft}>
                <span className={styles.expCardTitle}>{item.title}</span>
                <span className={styles.expCardOrg} style={{ color: item.color }}>{item.org}</span>
              </div>
              <div className={styles.expCardRight}>
                <span className={styles.expCardPeriod}>{item.period}</span>
                <span className={styles.expCardLocation}>{item.location}</span>
              </div>
            </div>
            <ul className={styles.expCardBullets}>
              {item.bullets.map(b => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function EducationSection() {
  return (
    <div className={styles.sectionContent}>
      {EDUCATION.map((item, i) => (
        <motion.div
          key={item.id}
          className={styles.eduCard}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08, duration: 0.22 }}
        >
          <div className={styles.eduCardAccent} />
          <div className={styles.eduCardBody}>
            <div className={styles.eduCardDegree}>{item.degree}</div>
            <div className={styles.eduCardInstitution}>{item.institution}</div>
            {item.school && <div className={styles.eduCardSchool}>{item.school}</div>}
            <div className={styles.eduCardMeta}>
              {item.period && <span className={styles.eduCardPeriod}>{item.period}</span>}
              <span className={styles.eduCardNotes}>{item.location}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function CertificationsSection() {
  return (
    <div className={styles.sectionContent}>
      {CERTIFICATIONS.map((item, i) => (
        <motion.div
          key={item.id}
          className={styles.certCard}
          style={{ borderColor: item.status === 'Earned' ? `${item.color}88` : 'rgba(255,255,255,0.1)' }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08, duration: 0.22 }}
        >
          <div className={styles.certCode} style={{ background: item.color }}>
            {item.code}
          </div>
          <div className={styles.certInfo}>
            <span className={styles.certName}>{item.name}</span>
            <span className={styles.certIssuer}>{item.issuer}</span>
          </div>
          <div
            className={styles.certStatus}
            style={{
              color:       item.status === 'Earned' ? '#22cc66' : '#f5c518',
              borderColor: item.status === 'Earned' ? '#22cc6666' : '#f5c51866',
            }}
          >
            {item.status === 'Earned' ? '✓ Earned' : '⟳ In Progress'}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function SkillsSection() {
  return (
    <div className={styles.sectionContent}>
      {SKILL_GROUPS.map((group, i) => (
        <motion.div
          key={group.label}
          className={styles.skillGroup}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06, duration: 0.2 }}
        >
          <span className={styles.skillGroupLabel} style={{ color: group.color }}>
            {group.label}
          </span>
          <div className={styles.skillGroupChips}>
            {group.skills.map(s => (
              <span
                key={s}
                className={styles.skillChip}
                style={{ borderColor: `${group.color}66` }}
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

const SECTION_COMPONENTS: Record<SectionId, () => ReactElement> = {
  experience:     ExperienceSection,
  education:      EducationSection,
  certifications: CertificationsSection,
  skills:         SkillsSection,
}

const SECTION_DESC: Record<SectionId, string> = {
  experience:     'Battle record: career history and professional achievements.',
  education:      'Training grounds: academic credentials and degrees.',
  certifications: 'Unlockables: professional certifications and credentials earned.',
  skills:         'Moveset: technical and professional skill categories.',
}

export function Resume() {
  const [activeSection, setActiveSection] = useState<SectionId>('experience')
  const ActiveContent = SECTION_COMPONENTS[activeSection]
  const navigate = useNavigate()

  useEffect(() => { document.title = 'Resume · Athavan Elangko' }, [])

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      const idx = VAULT_SECTIONS.findIndex(s => s.id === activeSection)
      switch (e.key) {
        case 'ArrowUp': {
          e.preventDefault()
          const prev = VAULT_SECTIONS[idx - 1]
          if (prev) { audioManager.playEffect('forward'); setActiveSection(prev.id) }
          break
        }
        case 'ArrowDown': {
          e.preventDefault()
          const next = VAULT_SECTIONS[idx + 1]
          if (next) { audioManager.playEffect('forward'); setActiveSection(next.id) }
          break
        }
        case 'a':
        case 'A':
          break
        case 'b':
        case 'B':
          audioManager.playEffect('back')
          navigate('/')
          break
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [activeSection, navigate])

  return (
    <>
      <StarsBackground />
      <motion.main
        className={styles.page}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* ── Top bar ── */}
        <header className={styles.topBar}>
          <Link to="/" className={styles.backBtn} onClick={() => audioManager.playEffect('back')}>← MAIN MENU</Link>
          <span className={styles.topBarSpacer} />
          <div className={styles.topBarRight}>
            <span className={styles.screenTitle}>ARCHIVE</span>
            <a
              href="/resume.pdf"
              download
              className={styles.downloadBtn}
              onClick={() => audioManager.playEffect('forward')}
            >
              ↓ DOWNLOAD PDF
            </a>
            <SoundToggle />
          </div>
        </header>

        {/* ── Main content ── */}
        <div className={styles.content}>

          {/* ── Left: archive tile nav ── */}
          <aside className={styles.vaultNav}>
            <p className={styles.vaultNavLabel}>ARCHIVE SECTIONS</p>
            {VAULT_SECTIONS.map((sec, i) => (
              <motion.button
                key={sec.id}
                type="button"
                className={[
                  styles.vaultTile,
                  activeSection === sec.id ? styles.vaultTileActive : '',
                ].join(' ')}
                onClick={() => { audioManager.playEffect('forward'); setActiveSection(sec.id) }}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07, duration: 0.24 }}
              >
                <span className={styles.vaultTileIcon} style={{ background: sec.color }}>
                  {sec.icon}
                </span>
                <div className={styles.vaultTileText}>
                  <span className={styles.vaultTileLabel}>{sec.label}</span>
                  <span className={styles.vaultTileCount}>{sec.count} entries</span>
                </div>
                <span className={styles.vaultTileArrow}>›</span>
              </motion.button>
            ))}

            {/* Vault flavor text at bottom */}
            <div className={styles.vaultFlavor}>
              <div className={styles.vaultFlavorLine} />
              <p className={styles.vaultFlavorText}>
                {SECTION_DESC[activeSection]}
              </p>
            </div>
          </aside>

          {/* ── Right: section content ── */}
          <div className={styles.contentPanel}>
            {/* Section header stripe */}
            {(() => {
              const sec = VAULT_SECTIONS.find(s => s.id === activeSection)!
              return (
                <div className={styles.contentHeader} style={{ borderLeftColor: sec.color }}>
                  <span className={styles.contentHeaderIcon} style={{ background: sec.color }}>
                    {sec.icon}
                  </span>
                  <div>
                    <h2 className={styles.contentHeaderTitle}>{sec.label}</h2>
                    <span className={styles.contentHeaderSub}>
                      {sec.count} entries in archive
                    </span>
                  </div>
                </div>
              )
            })()}

            {/* Scrollable content */}
            <div className={styles.contentScroll}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSection}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.18 }}
                >
                  <ActiveContent />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <footer className={styles.bottomBar}>
          <span className={styles.hint}>
            <kbd>↑↓</kbd> Navigate &nbsp;·&nbsp; <kbd>A</kbd> Open &nbsp;·&nbsp; <kbd>B</kbd> Back
          </span>
        </footer>
      </motion.main>
    </>
  )
}
