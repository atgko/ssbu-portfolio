import fighterImg from '../../assets/personal/fighter.jpg'
import { BACKGROUND, INTRO, NAME, STRENGTHS, TITLE } from '../../data/profile.ts'
import styles from './FighterPage.module.css'
import shared from './MobilePage.module.css'

export function FighterPage() {
  return (
    <div className={shared.page} data-screen="about">
      <div className={styles.photo}>
        <img src={fighterImg} alt="Athavan, smiling, in a blue suit in front of autumn trees" />
        <span className={styles.selected} aria-hidden="true">
          Selected
        </span>
      </div>
      <div className={shared.content}>
        <h2 className={shared.heading}>{NAME}</h2>
        <p className={styles.intro}>
          {TITLE}. {INTRO}
        </p>
        <p className={styles.intro}>{BACKGROUND}</p>
        <ul className={styles.strengths}>
          {STRENGTHS.map((s) => (
            <li key={s.name}>
              <h3>{s.name}</h3>
              <p>{s.result}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
