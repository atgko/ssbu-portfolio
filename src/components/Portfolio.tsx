import { useEffect, useMemo } from 'react'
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
import { ThemeContext } from '../theme/ThemeContext.ts'
import { useThemeSwitch } from '../theme/useThemeSwitch.ts'
import { audioManager } from '../audio/audioManager.ts'
import { MobileExperience } from './MobileExperience/MobileExperience.tsx'
import styles from './Portfolio.module.css'

/** These show the switch message in their own help line, on desktop. */
const HELP_LINE_PAGES = ['/', '/about', '/projects', '/resume', '/contact']

export function Portfolio() {
  const { pathname } = useLocation()
  // The blog reads normally on phones; every other page is replaced by the swipe version.
  const hasMobileVersion = !pathname.startsWith('/blog')
  const { theme, notice, toggle } = useThemeSwitch()
  const hasHelpLine = HELP_LINE_PAGES.includes(pathname)

  useEffect(() => audioManager.preload(), [])

  useSecretCombo(toggle)

  const state = useMemo(() => ({ theme, notice }), [theme, notice])

  return (
    <ThemeContext value={state}>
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

      <div className={`${styles.toast} ${hasHelpLine ? styles.toastQuiet : ''}`} role="status">
        {notice}
      </div>
    </ThemeContext>
  )
}
