import styles from './Footer.module.css';

export default function Footer({ name }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.text}>
          &copy; {currentYear} {name}. Dibuat sebagai CV pribadi.
        </p>
      </div>
    </footer>
  );
}
