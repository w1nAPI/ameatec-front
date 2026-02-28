import CustomButton from "../CustomButton/CustomButton";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <video
        className={styles.video}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/Ameteac.mp4" type="video/mp4" />
      </video>

      <div className={styles.overlay} />

      <div className={styles.content}>
        <div className={styles.content_title}>
          <h1>КОМПЛЕКСНЫЕ РЕШЕНИЯ</h1>
        </div>
        <div className={styles.content_text}>
          <h2>
            ДЛЯ
            <br />
            ПИЩЕВОЙ
            <br />
            ПРОМЫШЛЕННОСТИ
          </h2>
          <p>
            Более 30 лет опыта проектирования, поставки и обслуживания<br></br>
            оборудования для пищевой промышленности
          </p>
        </div>
        <div className={styles.btn}>
          <CustomButton
            buttonText={"УЗНАТЬ БОЛЬШЕ"}
            buttonLink="/catalog"
          ></CustomButton>
        </div>
      </div>
    </section>
  );
}
