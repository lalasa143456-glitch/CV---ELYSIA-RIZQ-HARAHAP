import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import Timeline from './Timeline';

export default function TrainingSection({ trainings }) {
  const { ref, isVisible } = useRevealOnScroll();

  const timelineItems = trainings.map((training) => ({
    id: training.id,
    meta: training.period,
    title: training.title,
    description: training.description,
    isActive: true,
  }));

  return (
    <section
      id="pelatihan"
      ref={ref}
      aria-labelledby="training-heading"
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Pengalaman Belajar</span>
          <h2 id="training-heading" className="section-title">
            Pelatihan
          </h2>
        </div>

        <Timeline items={timelineItems} />
      </div>
    </section>
  );
}
