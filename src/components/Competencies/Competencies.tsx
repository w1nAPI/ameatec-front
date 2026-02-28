import React from "react";
import styles from "./Competencies.module.css";
import CustomButton from "../CustomButton/CustomButton";

const competencies = [
  {
    title: "Консалтинг",
    text: "Мы предлагаем профессиональные консультации, надзор за инвесторами, сервисное обслуживание и техническое обучение, а также полную поддержку на протяжении всего процесса проектирования технологических линий.",
    icon: "/Icon/message-detail (4).png",
  },
  {
    title: "Наличие на складе",
    text: "Мы поддерживаем оптимальный складской запас наиболее востребованных запасных частей, термоголовок и чернил. Это позволяет существенно сократить сроки поставки и обеспечить клиентов всем необходимым для бесперебойной эксплуатации оборудования.",
    icon: "/Icon/box-alt.png",
  },
  {
    title: "Сертификаты",
    text: "Вся поставляемая продукция проходит обязательную оценку соответствия. Сертификаты и декларации подтверждают безопасность, качество и происхождение товара. По запросу направим сканы и укажем номера в официальных реестрах.",
    icon: "/Icon/newspaper.png",
  },
  {
    title: "Высокая надежность и гарантия качества",
    text: "Высокая надежность и качество продукции подтверждаются гарантией производителя. На все запасные части и оборудование распространяется гарантия сроком 12 месяцев с момента поставки, что обеспечивает уверенность клиентов в стабильной работе оборудования.",
    icon: "/Icon/shield-half.png",
  },
  {
    title: "Индивидуальный подход",
    text: "Мы обеспечиваем индивидуальный подход к каждому заказу, подбираем оптимальные решения, консультируем и сопровождаем на всех этапах взаимодействия, чтобы удовлетворить уникальные потребности каждого клиента.",
    icon: "/Icon/handshake.png",
  },
  {
    title: "Квалифицированные специалисты",
    text: "Наши квалифицированные сотрудники всегда готовы помочь подобрать необходимые запчасти и расходные материалы, учитывая индивидуальные требования каждого клиента и специфику оборудования.",
    icon: "/Icon/trophy-star.png",
  },
];

export const Competencies = () => {
  return (
    <section className={styles.competencies}>
      <div className={styles.topRow}>
        <div className={styles.competencies_header}>
          <h2>
            НАШИ
            <br />
            КОМПЕТЕНЦИИ
          </h2>
          <p>
            Успех — наше второе имя! Годы упорного труда позволили нам
            приобрести необходимые знания и навыки для решения практически любой
            задачи. Откройте для себя наши сильные стороны прямо сейчас!
          </p>
          <CustomButton buttonText="ЧИТАТЬ ДАЛЬШЕ" buttonLink="/about" />
        </div>

        <div className={styles.firstCard}>
          <div className={styles.icon}>
            <img src={competencies[0].icon} alt={competencies[0].title} />
          </div>
          <h3>{competencies[0].title}</h3>
          <p>{competencies[0].text}</p>
        </div>
      </div>

      <div className={styles.competencies_grid}>
        {competencies.slice(1).map((item, idx) => (
          <div key={idx} className={styles.competency_card}>
            <div className={styles.icon}>
              <img src={item.icon} alt={item.title} />
            </div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
