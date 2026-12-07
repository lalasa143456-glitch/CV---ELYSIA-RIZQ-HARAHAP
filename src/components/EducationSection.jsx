import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import Timeline from './Timeline';

export default function EducationSection({ education }) {
  const { ref, isVisible } = useRevealOnScroll();

  const timelineItems = education.map((entry) => ({
    id: entry.id,
    meta: entry.isCurrent ? 'Saat ini' : null,
    title: entry.institution,
    subtitle: entry.detail,
    isActive: entry.isCurrent,
  }));

  return (
    <section
      id="pendidikan"
      ref={ref}
      aria-labelledby="education-heading"
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Riwayat Akademik</span>
          <h2 id="education-heading" className="section-title">
            Pendidikan
          </h2>
        </div>

        <Timeline items={timelineItems} />
      </div>
    </section>
  );
}
