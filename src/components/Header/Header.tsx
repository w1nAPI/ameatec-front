import MainMenu from '../MainMenu/MainMenu';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <img src="/logo.jpeg" alt="Ameatek" />
      </div>
      <nav className={styles.nav}>
        <MainMenu/>
      </nav>
      <div className={styles.icons}>
        <img src="/search-alt.png" alt="Поиск" />
        <img src="/user.png" alt="Профиль" />
        <img src="/phone.png" alt="Телефон" />
      </div>
    </header>
  );
}
