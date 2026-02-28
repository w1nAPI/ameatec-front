import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <>
      <main className={styles.notFound}>
        <div className={styles.content}>
          <h1 className={styles.title}>404</h1>
          <p className={styles.subtitle}>Страница не найдена</p>
          <p className={styles.description}>
            Возможно, вы ошиблись в адресе или страница была перемещена.
          </p>
        </div>
      </main>
    </>
  );
}
