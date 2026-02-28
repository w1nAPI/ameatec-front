import CustomButton from "../CustomButton/CustomButton";
import styles from "./AmeatecBanner.module.css";

export default function AmeatecBanner() {
  return (
    <section className={styles.banner}>
      <div className={styles.content}>
        <div className={styles.left}>
          <h1>
            AMEATEC –<br />
            ТРАДИЦИОННО
            <br />
            НАДЕЖНЫЙ И СОВРЕМЕННЫЙ
          </h1>
        </div>

        <div className={styles.right}>
          <p>
            Добро пожаловать в мир, где инновационное мышление встречается с
            передовыми технологиями. Ознакомьтесь с нашими производственными
            возможностями и опытом, ознакомьтесь с нашими предыдущими проектами
            и узнайте, почему наши клиенты так легко доверяют нам. С AMEATEC вы
            можете быть уверены, что ваш проект будет выполнен на самом высоком
            уровне!
          </p>
          <CustomButton buttonText="Подробнее" buttonLink="/about" />
        </div>
      </div>
    </section>
  );
}
