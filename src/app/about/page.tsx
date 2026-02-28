"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./AboutPage.module.css";

export default function AboutPage() {
  const [imgError, setImgError] = useState(false);

  return (
    <main className="bg-white text-neutral-900">
      <section className="px-6 sm:px-8 md:px-[5.5vw] pt-12 pb-16">
        <div className="max-w-6xl mx-auto">
          <div
            className={`mb-8 lg:mb-0 lg:float-right lg:w-5/12 lg:ml-12 w-full ${styles.mediaWrapper}`}
            aria-hidden
          >
            <div className={styles.mediaInner}>
              {!imgError ? (
                <>
        
                  <Image
                    src="/about.jpg"
                    alt=""
                    fill
                    className={styles.bgImage}
                    priority
                    onError={() => setImgError(true)}
                  />
 
                  <Image
                    src="/about.jpg"
                    alt="О компании"
                    width={400}  
                    height={300}
                    className={styles.mainImage}
                    onError={() => setImgError(true)}
                  />
 
                  <div className={styles.overlay} />
                </>
              ) : (
                <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                  Фото недоступно
                </div>
              )}
            </div>
          </div>

          <article className={`text-neutral-700 w-full ${styles.article}`}>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-10 text-black relative inline-block">
              О нас
              <span
                className="absolute left-0 bottom-0 h-1 w-full rounded-full bg-gradient-to-r from-blue-500 via-blue-700 to-black opacity-80"
                aria-hidden="true"
              />
            </h1>

            <p className="text-base sm:text-lg leading-7 mb-6 indent-6">
              Уже более 14 лет наша компания занимается обеспечением предприятий
              запасными частями и расходными материалами к оборудованию для
              нанесения переменной информации на упаковку, упаковочными
              материалами, а также запасными частями для пищевого оборудования.
            </p>

            <h2 className="text-xl sm:text-2xl font-semibold text-neutral-900 mb-6 indent-6">
              Почему выбирают нас
            </h2>

            <p className="text-base sm:text-lg leading-7 mb-6 indent-6">
              Мы работаем в разных отраслях промышленности. Большой опыт в
              отрасли переработки мяса позволил нам достаточно быстро заслужить
              доверие в других секторах, включая упаковку и логистику. Стараясь
              делать нашу работу наилучшим образом, мы стремимся предоставить
              удобный и быстрый сервис, низкие цены и выгодные условия
              сотрудничества.
            </p>

            <p className="text-base sm:text-lg leading-7 mb-6 indent-6">
              Будь то термопечатающие головки, принтеры этикеток, чернила для
              каплеструйной маркировки и многое другое — мы будем рады
              предложить Вам качественную продукцию на более выгодных условиях:
            </p>

            <ul className="space-y-5 mb-8 list-none m-0">
              <li className="flex gap-4">
                <span
                  className={`flex-shrink-0 mt-1.5 w-3 h-3 rounded-full ${styles.dot}`}
                />
                <p className="text-neutral-700 text-sm sm:text-base leading-7 m-0">
                  термопечатающие головки Bizerba, TSC, Videojet, Markem-Image,
                  Datamax, HONEYWELL (Intermec), Zebra, CAB и многие другие —
                  оригинальные и альтернативные.
                </p>
              </li>

              <li className="flex gap-4">
                <span
                  className={`flex-shrink-0 mt-1.5 w-3 h-3 rounded-full ${styles.dot}`}
                />
                <p className="text-neutral-700 text-sm sm:text-base leading-7 m-0">
                  принтеры этикеток TSC, Zebra, CAB, Toshiba, Sato и запасные
                  части.
                </p>
              </li>

              <li className="flex gap-4">
                <span
                  className={`flex-shrink-0 mt-1.5 w-3 h-3 rounded-full ${styles.dot}`}
                />
                <p className="text-neutral-700 text-sm sm:text-base leading-7 m-0">
                  сканеры Datalogic и Motorola (Symbol).
                </p>
              </li>

              <li className="flex gap-4">
                <span
                  className={`flex-shrink-0 mt-1.5 w-3 h-3 rounded-full ${styles.dot}`}
                />
                <p className="text-neutral-700 text-sm sm:text-base leading-7 m-0">
                  термотрансферные ленты (риббоны) Flat Head и Near Edge для
                  большинства брендов.
                </p>
              </li>
            </ul>

            <p className="text-base sm:text-lg leading-7 mb-6 indent-6">
              Также для перерабатывающих предприятий представлен список
              производителей оборудования, запасные части к которым мы
              предлагаем как под заказ, так и со склада: EFA, JWE, DICK, RUEHLE,
              FREY, GUENTHER, HENNEKEN, HILUTEC и др.
            </p>

            <p className="text-base sm:text-lg leading-7 mb-0 indent-6">
              Расходные и быстроизнашивающиеся компоненты оборудования мы всегда
              стараемся иметь на складе, постоянно увеличивая ассортимент. В
              случае отсутствия необходимой запчасти на складе мы организуем её
              заказ и доставку в минимально возможные сроки.
            </p>
          </article>

          <div className="clear-both" />
        </div>
      </section>

      <section className="bg-gray-100 text-neutral-900 py-12">
        <div className="px-6 sm:px-8 md:px-[5.5vw] max-w-6xl mx-auto">
          <h3 className="text-2xl sm:text-2xl font-semibold mb-6">
            Направления поставок
          </h3>

          <div className="grid sm:grid-cols-2 gap-y-6 gap-x-8 text-sm sm:text-base">
            <ListItem text="Термопечатающие головки Bizerba, TSC, Videojet, Markem-Image, Datamax, Honeywell (Intermec), Zebra, CAB — оригинальные и альтернативные." />
            <ListItem text="Принтеры этикеток TSC, Zebra, CAB, Toshiba, Sato, Honeywell (Intermec), Godex и запасные части." />
            <ListItem text="Сканеры Datalogic и Motorola (Symbol)." />
            <ListItem text="Риббоны / термотрансферные ленты Flat Head и Near Edge для Avery/Novexx, Sato, Datamax и др." />
            <ListItem text="Чернила и разбавители для каплеструйной маркировки на большинстве поверхностей." />
            <ListItem text="Комплектующие для пищевого оборудования EFA, JWE, DICK, RUEHLE, FREY и др. — со склада и под заказ." />
          </div>
        </div>
      </section>
    </main>
  );
}

function ListItem({ text }: { text: string }) {
  return (
    <div className="flex gap-3">
      <span
        className={`w-3 h-3 mt-1.5 rounded-full flex-shrink-0 ${styles.dot}`}
      />
      <p className="text-neutral-700 text-sm sm:text-base leading-6 m-0">
        {text}
      </p>
    </div>
  );
}
