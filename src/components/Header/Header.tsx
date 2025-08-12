import MainMenu from "../MainMenu/MainMenu";
import styles from "./Header.module.css";
import HeaderSimple from '../HeaderSimple/HeaderSimple';
import SearchForm from '../SearchForm';

export default function Header() {
  return (
    <header className={styles.header}>
      <HeaderSimple />
      <div style={{ display: "flex", alignItems: "center" , justifyContent: "space-between" }}>
        <MainMenu />
        <SearchForm></SearchForm>
      </div>
    </header>
  );
}
