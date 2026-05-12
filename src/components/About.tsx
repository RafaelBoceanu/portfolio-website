import { about } from '../data/content'
import type { TagVariant } from '../data/content'
import styles from './About.module.css'

function tagClass(variant: TagVariant) {
  if (variant === 'blue') return 'tag tag--blue'
  if (variant === 'gray') return 'tag tag--gray'
  return 'tag'
}

export default function About() {
  return (
    <section id="about">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-num">01</span>
          <h2 className="section-title">About me</h2>
        </div>

        <div className={styles.grid}>
          <div className={styles.text}>
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className={styles.stack}>
            {about.stack.map(row => (
              <div key={row.label} className={styles.stackRow}>
                <span className={styles.stackLabel}>{row.label}</span>
                <div className="tags">
                  {row.tags.map(t => (
                    <span key={t} className={tagClass(row.variant)}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
