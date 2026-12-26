import { useState, useCallback, useEffect, useRef } from 'react'
import { Navigate, Routes, Route, useLocation } from 'react-router-dom'
import { Home } from '../pages/Home.tsx'
import { About } from '../pages/About.tsx'
import { Projects } from '../pages/Projects.tsx'
import { Blog } from '../pages/Blog.tsx'
import { Resume } from '../pages/Resume.tsx'
import { Contact } from '../pages/Contact.tsx'
import { BuildStory } from '../pages/BuildStory.tsx'
import { NotFound } from '../pages/NotFound.tsx'
import { useSecretCombo } from '../hooks/useSecretCombo.ts'
import { audioManager } from '../audio/audioManager.ts'
import { MobileExperience } from './MobileExperience/MobileExperience.tsx'
import styles from './Portfolio.module.css'

export function Portfolio() {
  const { pathname } = useLocation()
  // The blog reads normally on phones; every other page is replaced by the swipe version.
  const hasMobileVersion = !pathname.startsWith('/blog')
  const isMelee = useRef(false)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => audioManager.preload(), [])

  const handleCombo = useCallback(() => {
    isMelee.current = !isMelee.current
    const next = isMelee.current
    document.documentElement.setAttribute('data-theme', next ? 'melee' : '')
    audioManager.setTheme(next ? 'melee' : 'ssbu')
    setToast(next ? 'MELEE MODE' : 'ULTIMATE MODE')
    setTimeout(() => setToast(null), 1800)
  }, [])

  useSecretCombo(handleCombo)

  return (
    <>
      {hasMobileVersion && <MobileExperience />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/skills" element={<Navigate to="/blog" replace />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/build-story" element={<BuildStory />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      {toast && (
        <div key={toast} className={styles.toast}>
          <span className={styles.toastTitle}>{toast}</span>
          <span className={styles.toastSub}>L → R → A → SPACE</span>
        </div>
      )}
    </>
  )
}
