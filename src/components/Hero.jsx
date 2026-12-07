import { useState } from 'react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import GitHubAction from './GitHubAction';
import styles from './Hero.module.css';

// Memuat foto profil secara opsional jika file src/assets/profile.jpg tersedia.
const profileAssets = import.meta.glob(
  '../assets/profile.{jpg,jpeg,png,webp}',
  { eager: true, import: 'default' }
);
const resolvedProfilePhoto = Object.values(profileAssets)[0] || '';

export default function Hero({ personal, summary }) {
  const { ref, isVisible } = useRevealOnScroll();
  const [imageError, setImageError] = useState(false);

  const showPhoto = Boolean(resolvedProfilePhoto) && !imageError;

  return (
    <section
      id="tentang"
      ref={ref}
      aria-labelledby="hero-heading"
      className={`section ${styles.hero} reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className={styles.card}>
          <div className={styles.topRow}>
            <div className={styles.avatarWrapper}>
              {showPhoto ? (
                <img
                  src={resolvedProfilePhoto}
                  alt={`Foto profil ${personal.name}`}
                  className={styles.avatarImage}
                  onError={() => setImageError(true)}
                />
              ) : (
                <div
                  className={styles.avatarFallback}
                  role="img"
                  aria-label={`Inisial ${personal.name}: ${personal.initials}`}
                >
                  {personal.initials}
                </div>
              )}
            </div>

            <div className={styles.identity}>
              <span className={styles.statusBadge}>
                <span className={styles.statusDot} aria-hidden="true" />
                {personal.status}
              </span>
              <h1 id="hero-heading" className={styles.name}>
                {personal.name}
              </h1>
            </div>
          </div>

          <p className={styles.summary}>{summary}</p>

          <div className={styles.actions}>
            <a
              href={`mailto:${personal.email}`}
              className={styles.primaryButton}
              aria-label={`Kirim email ke ${personal.email}`}
            >
              <svg
                width="18"
                height="18"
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
              <span>Hubungi via Email</span>
            </a>

            <GitHubAction
              url={personal.githubUrl}
              placeholderLabel={personal.githubPlaceholderLabel}
              variant="button"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
