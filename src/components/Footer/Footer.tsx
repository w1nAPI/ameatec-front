import Link from "next/link";
import styles from "./Footer.module.css";
import { CategoryType } from "@/app/api/category/enum/category-type.enum";
import { CategoryApi } from "@/app/api/category/categoryApi";
import CopyLink from "./CopyLink";

type CategoryItem = {
  id: number;
  name: string;
  type?: string;
};

export const revalidate = 86400;

export default async function Footer() {
  let categories: CategoryItem[] = [];

  try {
    categories = await CategoryApi.getAll();
  } catch (e) {
    console.error("Не удалось загрузить категории", e);
    categories = [];
  }

  return (
    <>
      <footer className={styles.footer}>
        <div className={styles.footerContainer}>
          <div className={styles.logoWrapper}>
            <Link href="/">
              <img
                src="/logo-footer.png"
                alt="Ameatec"
                className={styles.logo}
              />
            </Link>
          </div>

          <div className={styles.columns}>
            <div className={styles.column}>
              <h3 className={styles.sectionTitle}>
                О продукции
                <span className={styles.underline} />
              </h3>
              <ul className={styles.list}>
                {categories.map((item) => {
                  const href =
                    item.type === CategoryType.CONTENT
                      ? `/content/${item.id}`
                      : `/products/${item.name.toLowerCase().replace(/\s+/g, "-")}`;
                  return (
                    <li key={item.id} className={styles.listItem}>
                      <Link href={href}>{item.name}</Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className={styles.column}>
              <h3 className={styles.sectionTitle}>
                О компании
                <span className={styles.underline} />
              </h3>
              <ul className={styles.list}>
                <li className={styles.listItem}>
                  <Link href="/about">О компании</Link>
                </li>
                <li className={styles.listItem}>
                  <Link href="/catalog/">Каталог</Link>
                </li>
                <li className={styles.listItem}>
                  <Link href="/certificate">Сертификаты</Link>
                </li>
                <li className={styles.listItem}>
                  <Link href="/blog">Блог</Link>
                </li>
                <li className={styles.listItem}>
                  <Link href="/admin/login">Панель администратора</Link>
                </li>
              </ul>
            </div>
            <div className={styles.column}>
              <h3 className={styles.sectionTitle}>
                Контакты
                <span className={styles.underline} />
              </h3>
              <address className={styles.address}>
                ООО «АМИТЕК», Московская обл., г. Щелково, ул. Центральная, д.
                17
                <br />
                Телефон:
                <CopyLink text="+7 (495) 973 19 09" className={styles.copyLink}>
                  +7 (495) 973 19 09
                </CopyLink>
                <br />
                Моб:
                <CopyLink text="+7 (915) 467 40 02" className={styles.copyLink}>
                  +7 (915) 467 40 02
                </CopyLink>
                <br />
                Эл.почта:
                <CopyLink text="amitec-m@yandex.ru" className={styles.copyLink}>
                  amitec-m@yandex.ru
                </CopyLink>
                <br />
                <Link href="/sitemap">Карта сайта</Link>
              </address>
            </div>
          </div>
        </div>
      </footer>

      <div className={styles.footerBottom}>
        <p>© 2017–{new Date().getFullYear()} Ameatec.</p>
        <p>Разработано: w1napi@icloud.ru</p>
      </div>
    </>
  );
}
