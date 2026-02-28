import Image from "next/image";
import React from "react";
import styles from "./StaticCustomers.module.css";

const StaticCustomers: React.FC = () => {
  return (
    <div className={styles.wrapper}> 
      <div className={styles.section}>
        <div className={styles.text}>
          <h2>Наши заказчики — это</h2>
          <p>
            Промышленные предприятия, предприятия общественного питания, склады
            и торговые центры.
          </p>
        </div>
        <div className={styles.image}>
          <Image
            src="/i1.png"
            alt="Заказчики"
            width={600}
            height={400}
            style={{
              width: "100%",
              height: "auto",
              objectFit: "cover",
             
            }}
          />
        </div>
      </div> 
      <div className={`${styles.section} ${styles.reverse}`}>
        <div className={styles.text}>
          <h2>Мы обеспечиваем поставку во все регионы России.</h2>
          <p>
            Мы предлагаем нашим заказчикам выгодные цены и быстрые сроки
            поставок в случае отсутствия необходимой позиции на складе.
          </p>
        </div>{" "}
        <div className={styles.image}>
          <Image
            src="/i2.png"
            alt="Поставка"
            width={600}
            height={400}
            style={{
              width: "100%",
              height: "auto",
              objectFit: "cover",
             
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default StaticCustomers;
