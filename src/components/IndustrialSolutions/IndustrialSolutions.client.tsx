"use client";

import Link from "next/link";
import styles from "./IndustrialSolutions.module.css";
import { imageEndpoints } from "@/app/api/config";

interface CategoryItem {
  id: number;
  name: string;
  image?: string;
  category?: string;
}

type Props = { categories: CategoryItem[] };

export default function IndustrialSolutionsClient({ categories }: Props) {
  return (
    <section className={styles.banner}>
      <div className={styles.content}>
        <div className={styles.left}>
          <h1>
            РЕШЕНИЯ ДЛЯ
            <br />
            ПРОМЫШЛЕННОСТИ
          </h1>
        </div>

        <div className={styles.right}>
          <p>
            Отрасль постоянно развивается, а возникающие сложные задачи требуют
            проверенных и инновационных решений. В нашем каталоге представлены
            продукты и сервисы, которые позволяют эффективно решать эти задачи,
            обеспечивая комплексную поддержку на каждом этапе производственного
            процесса. С нами вы открываете новые возможности, оптимизируете
            бизнес и укрепляете лидерские позиции в своей отрасли.
          </p>
        </div>
      </div>

      <div className={styles.cards}>
        {categories.map((item) => (
          <Link
            key={item.id}
            href={`/category/${item.id}`}
            className={styles.card}
          >
            <div className={styles.icon}>
              <img
                src={
                  item.image
                    ? imageEndpoints.blog(item.image)
                    : "/placeholder.png"
                }
                alt={item.name}
                loading="lazy"
                onError={(e) =>
                  ((e.currentTarget as HTMLImageElement).src =
                    "/placeholder.png")
                }
              />
            </div>

            <h1>{item.name}</h1>
          </Link>
        ))}
      </div>
    </section>
  );
}
