import fighterImg from '../assets/personal/fighter.jpg'
import { ScreenFrame } from '../components/ScreenFrame/ScreenFrame.tsx'
import { BACKGROUND, INTRO, NAME, STRENGTHS, TITLE } from '../data/profile.ts'
import { usePicker } from '../hooks/usePicker.ts'
import styles from './About.module.css'

export function About() {
  const { selected, itemProps } = usePicker(STRENGTHS.length)
  const strength = STRENGTHS[selected]!

  return (
    <ScreenFrame screen="about" title="About" footer={BACKGROUND}>
      <div className={styles.layout}>
        <div className={styles.photo}>
          <img src={fighterImg} alt="Athavan, smiling, in a blue suit in front of autumn trees" />
          <span className={styles.selected} aria-hidden="true">
            Selected
          </span>
        </div>
        <div className={styles.text}>
          <h1>{NAME}</h1>
          <p className={styles.intro}>
            {TITLE}. {INTRO}
          </p>
          <div className={styles.moves}>
            <div className={styles.list} role="group" aria-label="Strengths">
              {STRENGTHS.map((s, i) => (
                <button key={s.name} className={`slab ${styles.move}`} {...itemProps(i)}>
                  <span>{s.name}</span>
                </button>
              ))}
            </div>
            <section className={styles.proof} aria-live="polite">
              <h2>{strength.result}</h2>
              <p>{strength.detail}</p>
            </section>
          </div>
        </div>
      </div>
    </ScreenFrame>
  )
}
