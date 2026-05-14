import { projects } from '../data/content'
import type { TagVariant, Project } from '../data/content'
import styles from './Projects.module.css'

function tagClass(variant: TagVariant) {
  if (variant === 'blue') return 'tag tag--blue'
  if (variant === 'gray') return 'tag tag--gray'
  return 'tag'
}

function YoutubeEmbed({ id }: { id: string }) {
  return (
    <div className={styles.videoWrap}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title="Gameplay Video"
        loading="lazy"
        allowFullScreen
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        className={styles.videoFrame}
      />
    </div>
  )
}

function FeaturedCard({ p }: { p: Project }) {
  return (
    <div className={styles.featured}>
      {p.badge && <span className={styles.badge}>{p.badge}</span>}
      <div className={styles.featuredInner}>
        <div>
          <h3 className={styles.title}>{p.title}</h3>
          <p className={styles.desc}>{p.description}</p>
          <div className="tags">
            {p.tags.map(t => (
              <span key={t.label} className={tagClass(t.variant)}>{t.label}</span>
            ))}
          </div>
        </div>
        <div>
          <p className={styles.stackLabel} style={{ marginBottom: '0.75rem' }}>What I built</p>
          <p className={styles.desc} style={{ fontSize: '12px' }}>{p.featuredExtra}</p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            {p.liveUrl && (
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ marginTop: '1.5rem', fontSize: '11px' }}
              >
                Visit {p.liveUrl.replace('https://', '')} ↗
              </a>
            )}
            {p.href && (
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ marginTop: '1.5rem',fontSize: '11px' }}
              >
                GitHub Project ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <div className={styles.card}>
      {p.youtubeId && <YoutubeEmbed id={p.youtubeId} />}
      <div className={styles.cardBody}>
        <span className={styles.cardLabel}>{p.label}</span>
        <h3 className={styles.title}>{p.title}</h3>
        <p className={styles.desc}>{p.description}</p>
        <div className="tags">
          {p.tags.map(t => (
            <span key={t.label} className={tagClass(t.variant)}>{t.label}</span>
          ))}
        </div>
        {p.href && (
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cardLink}
          >
            GitHub Project ↗
          </a>
        )}
      </div>
    </div>
  )
}
 
function CategorySection({ title, items }: { title: string; items: Project[] }) {
  if (items.length === 0) return null
  const featured = items.filter(p => p.featured)
  const rest = items.filter(p => !p.featured)
 
  return (
    <div className={styles.category}>
      <h3 className={styles.categoryTitle}>{title}</h3>
      <div className={styles.grid}>
        {featured.map(p => <FeaturedCard key={p.title} p={p} />)}
        {rest.map(p => <ProjectCard key={p.title} p={p} />)}
      </div>
    </div>
  )
}

export default function Projects() {
  const apps  = projects.filter(p => p.category === 'app')
  const games = projects.filter(p => p.category === 'game')
 
  return (
    <section id="projects">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-num">03</span>
          <h2 className="section-title">Projects</h2>
        </div>
 
        <CategorySection title="Apps" items={apps} />
        <CategorySection title="Games" items={games} />
      </div>
    </section>
  )
}
