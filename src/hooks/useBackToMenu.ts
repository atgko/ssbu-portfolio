import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { audioManager } from '../audio/audioManager.ts'

/** B goes back to the main menu, as in the game, unless the visitor is typing. */
export function useBackToMenu() {
  const navigate = useNavigate()

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key.toLowerCase() !== 'b' || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      audioManager.playEffect('back')
      navigate('/')
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [navigate])
}
