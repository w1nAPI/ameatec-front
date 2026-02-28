import MainMenu, { CategoryItem } from "../MainMenu/MainMenu";
import HeaderSimple from "../HeaderSimple/HeaderSimple";
import SearchForm from "../ui/SearchForm";
import HamburgerMenu from "../HamburgerMenu/HamburgerMenu";
import { CategoryApi } from "@/app/api/category/categoryApi";
import styles from "./Header.module.css";

export const revalidate = 86400;

export default async function Header() {
  let catalogItems: CategoryItem[] = [];

  try {
    const responseCategories = await CategoryApi.getAll();

    catalogItems = responseCategories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      image: cat.image,
      type: cat.type?.toString(),
      descriptionCategories: cat.descriptionCategories?.map((dc) => ({
        ...dc,
        ozonId: dc.ozonId ?? undefined,
      })),
      contentBlocks: cat.contentBlocks,
    }));
  } catch (err) {
    catalogItems = [];
    console.error("Не удалось загрузить категории:", err);
  }

  return (
    <header className={styles.header}>
      <HeaderSimple />
      <div
        style={{
          padding: "0.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <MainMenu catalogItems={catalogItems} />
        <SearchForm />
        <HamburgerMenu catalogItems={catalogItems} />
      </div>
    </header>
  );
}
