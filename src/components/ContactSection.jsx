import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import GitHubAction from './GitHubAction';
import styles from './ContactSection.module.css';

export default function ContactSection({ personal }) {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section
      id="kontak"
      ref={ref}
      aria-labelledby="contact-heading"
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Terhubung</span>
          <h2 id="contact-heading" className="section-title">
            Kontak
          </h2>
        </div>

        <div className={styles.grid}>
          <a
            href={`mailto:${personal.email}`}
            className={styles.contactCard}
            aria-label={`Kirim email ke ${personal.email}`}
          >
            <span className={styles.iconBox}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </span>
            <span className={styles.content}>
              <span className={styles.label}>Email</span>
              <span className={styles.value}>{personal.email}</span>
            </span>
          </a>

          <GitHubAction
            url={personal.githubUrl}
            placeholderLabel={personal.githubPlaceholderLabel}
            variant="card"
          />
        </div>
      </div>
    </section>
  );
}
