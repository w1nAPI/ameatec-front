import Link from "next/link";
import styles from "./Sitemap.module.css";
import { CategoryType } from "@/app/api/category/enum/category-type.enum";
import { CategoryApi } from "../api/category/categoryApi";
import { ResponseCategory } from "../api/category/interface/response-category.interface";

export const revalidate = 86400;

export default async function Sitemap() {
  let categories: ResponseCategory[] = [];

  try {
    categories = await CategoryApi.getAll();
  } catch (err) {
    console.error("Не удалось загрузить категории:", err);
    categories = [];
  }

  const shopCategories = categories.filter((c) => c.type === CategoryType.SHOP);
  const contentCategories = categories.filter(
    (c) => c.type === CategoryType.CONTENT,
  );

  return (
    <main className={styles.sitemap}>
      <h1>Карта сайта</h1>
      <div className={styles.columns}>
        <div className={styles.column}>
          <h2>Продукция</h2>
          <ul>
            {shopCategories.map((cat) => (
              <li key={cat.id}>
                <Link
                  href={`/catalog?category=${cat.id}`}
                  className={styles.categoryName}
                >
                  {cat.name}
                </Link>
                {(cat.descriptionCategories?.length ?? 0) > 0 && (
                  <ul className={styles.descriptionList}>
                    {cat.descriptionCategories!.map((desc) => (
                      <li key={desc.id}>
                        <Link
                          href={`/catalog?category=${cat.id}&desc=${desc.id}`}
                          className={styles.descriptionLink}
                        >
                          <p className={styles.description}>
                            {desc.description || desc.name}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.column}>
          <h2>Контент</h2>
          <ul>
            {contentCategories.map((cat) => (
              <li key={cat.id}>
                <Link href={`/content/${cat.id}`}>{cat.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.column}>
          <h2>О компании</h2>
          <ul>
            <li>
              <Link href="/">Главная</Link>
            </li>
            <li>
              <Link href="/about">О компании</Link>
            </li>
            <li>
              <Link href="/catalog">Каталог</Link>
            </li>
            <li>
              <Link href="/certificate">Сертификаты</Link>
            </li>
            <li>
              <Link href="/blog">Блог</Link>
            </li>
            <li>
              <Link href="/admin/login">Панель администратора</Link>
            </li>
          </ul>
        </div>

        <div className={styles.column}>
          <h2>Контакты</h2>
          <ul>
            <li>ООО «АМИТЕК»</li>
            <li>Московская обл., г. Щелково, ул. Центральная, д. 17</li>
            <li>
              <a href="tel:+74959731909">+7 (495) 973 19 09</a>
            </li>
            <li>
              <a href="tel:+79154674002">+7 (915) 467 40 02</a>
            </li>
            <li>
              <a href="mailto:amitec-m@yandex.ru">amitec-m@yandex.ru</a>
            </li>
            <li>
              <Link href="/sitemap">Карта сайта</Link>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
