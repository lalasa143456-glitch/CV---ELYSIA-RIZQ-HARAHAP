import styles from './Timeline.module.css';

export default function Timeline({ items }) {
  return (
    <ol className={styles.timeline}>
      {items.map((item) => (
        <li key={item.id} className={styles.item}>
          <span
            className={`${styles.marker} ${item.isActive ? styles.markerActive : ''}`}
            aria-hidden="true"
          />
          <article className={styles.card}>
            {item.meta ? <p className={styles.meta}>{item.meta}</p> : null}
            <h3 className={styles.title}>{item.title}</h3>
            {item.subtitle ? (
              <p className={styles.subtitle}>{item.subtitle}</p>
            ) : null}
            {item.description ? (
              <p className={styles.description}>{item.description}</p>
            ) : null}
          </article>
        </li>
      ))}
    </ol>
  );
}
