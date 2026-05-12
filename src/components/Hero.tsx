import { meta, stats } from '../data/content'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.inner}>
        <p className={`${styles.eyebrow} fade-up`}>
          {meta.available ? 'Available for work' : ''} · {meta.location} based
        </p>

        <h1 className={`${styles.heading} fade-up`} style={{ animationDelay: '0.1s' }}>
          {meta.name.split(' ')[0]}
          <br />
          <span className={styles.muted}>{meta.name.split(' ')[1]}</span>
        </h1>

        <p className={`${styles.sub} fade-up`} style={{ animationDelay: '0.2s' }}>
          {meta.tagline}
        </p>

        <div className={`${styles.cta} fade-up`} style={{ animationDelay: '0.3s' }}>
          <a href="#about" className="btn-primary">Read about me →</a>
          <a href="#projects" className="btn-secondary">See projects</a>
        </div>

        <div className={`${styles.stats} fade-up`} style={{ animationDelay: '0.4s' }}>
          {stats.map(s => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statNum}>{s.num}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
