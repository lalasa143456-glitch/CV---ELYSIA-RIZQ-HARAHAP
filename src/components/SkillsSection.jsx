import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import styles from './SkillsSection.module.css';

export default function SkillsSection({ skills }) {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <section
      id="keahlian"
      ref={ref}
      aria-labelledby="skills-heading"
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Kompetensi</span>
          <h2 id="skills-heading" className="section-title">
            Keahlian
          </h2>
        </div>

        <ul className={styles.chipList} aria-label="Daftar keahlian">
          {skills.map((skill) => (
            <li key={skill} className={styles.chip}>
              <span className={styles.chipDot} aria-hidden="true" />
              <span>{skill}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
