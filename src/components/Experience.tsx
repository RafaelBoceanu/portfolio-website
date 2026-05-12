import { experience } from '../data/content'
import type { TagVariant } from '../data/content'
import styles from './Experience.module.css'

function tagClass(variant: TagVariant) {
  if (variant === 'blue') return 'tag tag--blue'
  if (variant === 'gray') return 'tag tag--gray'
  return 'tag'
}

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-num">02</span>
          <h2 className="section-title">Experience</h2>
        </div>

        <ul className={styles.list}>
          {experience.map(item => (
            <li key={item.company + item.date} className={styles.item}>
              <span className={styles.date}>{item.date}</span>
              <div className={styles.body}>
                <p className={styles.role}>{item.role}</p>
                <p className={styles.company}>{item.company}</p>
                <p className={styles.desc}>{item.description}</p>
                <div className="tags">
                  {item.tags.map(t => (
                    <span key={t.label} className={tagClass(t.variant)}>{t.label}</span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
