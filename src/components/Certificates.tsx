import { useEffect } from 'react'
import { certificates } from '../data/content'
import type { TagVariant, CertBadge } from '../data/content'
import styles from './Certificates.module.css'

function tagClass(variant: TagVariant) {
  if (variant === 'blue') return 'tag tag--blue'
  if (variant === 'gray') return 'tag tag--gray'
  return 'tag'
}

const BADGE_SCRIPTS: Record<CertBadge['type'], string> = {
    credly: '//cdn.credly.com/assets/utilities/embed.js'
    //Future providers here
}

function BadgeEmbed({ badge }: { badge: CertBadge }) {
    useEffect(() => {
        const src = BADGE_SCRIPTS[badge.type]
        if (!src || document.querySelector(`script[src="${src}"]`)) return
        const script = document.createElement('script')
        script.src = src
        script.async = true
        document.body.appendChild(script)
    }, [badge.type])

    if (badge.type === 'credly') {
        return (
            <div
                className={styles.badge}
                data-iframe-width="150"
                data-iframe-height="270"
                data-share-badge-id={badge.id}
                data-share-badge-host="https://www.credly.com"
            />
        )
    }

    return null
}

export default function Certificates() {
  return (
    <section id="certificates">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-num">04</span>
          <h2 className="section-title">Certificates</h2>
        </div>
 
        <ul className={styles.list}>
          {certificates.map(cert => (
            <li key={cert.title}>
              <a
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.card}
              >
                <div className={styles.left}>
                  <p className={styles.title}>{cert.title}</p>
                  <p className={styles.issuer}>{cert.issuer}</p>
                  <div className="tags" style={{ marginTop: '0.6rem' }}>
                    {cert.tags.map(t => (
                      <span key={t.label} className={tagClass(t.variant)}>{t.label}</span>
                    ))}
                  </div>
                </div>
                <div className={styles.right}>
                  {cert.badge && <BadgeEmbed badge={cert.badge} />}
                  {cert.date && <span className={styles.date}>{cert.date}</span>}
                  <span className={styles.arrow} aria-hidden>↗</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
