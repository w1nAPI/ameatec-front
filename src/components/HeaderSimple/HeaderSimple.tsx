import styles from "./HeaderSimple.module.css";

export default function HeaderSimple() {
  return (
    <div className={styles.headerSimple}>
      <div className={styles.logo}>
        <img src="/logo.jpeg" alt="Ameatek" />
      </div>
      <ul className={styles.icons}>
        <li>
          <img src="/phone.png" alt="Телефон" />
          <h1>+7 (495) 973 19 09 </h1>{" "}
        </li>
        <li>
          <img src="/envelope.png" alt="Почта" />
          <h1>amitec-m@yandex.ru</h1>
        </li>
      </ul>
    </div>
  );
}
