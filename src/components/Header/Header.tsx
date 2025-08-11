import MainMenu from "../MainMenu/MainMenu";
import styles from "./Header.module.css";
import HeaderSimple from '../HeaderSimple/HeaderSimple';

export default function Header() {
  return (
    <header className={styles.header}>
      <HeaderSimple />
      <MainMenu />
    </header>
  );
}
