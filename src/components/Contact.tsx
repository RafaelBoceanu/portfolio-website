import { links } from '../data/content'
import styles from './Contact.module.css'

const contactLinks = [
  { label: '', value: 'Email',         href: 'mailto:rafaelboceanu@gmail.com' },
  { label: '', value: 'LinkedIn',      href: links.linkedin },
  { label: '', value: 'GitHub',        href: links.github },
  { label: '', value: 'Published Games', href: links.itch },
  { label: '', value: 'Bocora - Travel Budget Tracker',    href: links.bocora },
]

export default function Contact() {
  return (
    <section id="contact">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-num">05</span>
          <h2 className="section-title">Contact</h2>
        </div>

        <div className={styles.inner}>
          <div>
            <h3 className={styles.heading}>
              Let's work<br />together.
            </h3>
            <p className={styles.sub}>
              I'm currently open to roles in game development and software
              engineering. Based in the UK, open to remote or hybrid.
            </p>
          </div>

          <ul className={styles.links}>
            {contactLinks.map(l => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  <div>
                    <span className={styles.linkLabel}>{l.label}</span>
                    <span className={styles.linkValue}>{l.value}</span>
                  </div>
                  <span className={styles.linkArrow} aria-hidden>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
