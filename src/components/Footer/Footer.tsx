export default function Footer() {
  const sectionTitleStyle = {
    fontSize: "18px",
    fontWeight: "700",
    color: "#2c3e50",
    marginBottom: "8px",
    position: "relative" as const,
    paddingBottom: "6px",
  };

  const underlineStyle = {
    content: '""',
    position: "absolute" as const,
    bottom: 0,
    left: 0,
    width: "40px",
    height: "3px",
    backgroundColor: "#3498db",
    borderRadius: "2px",
  };

  return (
    <>
      <footer
        style={{
          backgroundColor: "#f1f1f1",
          padding: "30px 10px",
          color: "#333",
          fontSize: "14px",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 20px",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: 30 }}>
            <img src="/logo-footer.png" alt="Ameatec" style={{ height: 70 }} />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "40px",
              textAlign: "left",
            }}
          >
            <div style={{ flex: "1 1 220px", minWidth: 220 }}>
              <h3 style={sectionTitleStyle}>
                О продукции
                <span style={underlineStyle} />
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                <li>
                  <a href="#" style={{ color: "#333", textDecoration: "none" }}>
                    Термоголовки
                  </a>
                </li>
                <li>
                  <a href="#" style={{ color: "#333", textDecoration: "none" }}>
                    Оборудование и запчасти для этикетировки
                  </a>
                </li>
                <li>
                  <a href="#" style={{ color: "#333", textDecoration: "none" }}>
                    Оборудование и запчасти для пищевых производств
                  </a>
                </li>
                <li>
                  <a href="#" style={{ color: "#333", textDecoration: "none" }}>
                    Риббоны
                  </a>
                </li>
                <li>
                  <a href="#" style={{ color: "#333", textDecoration: "none" }}>
                    Чернила
                  </a>
                </li>
                <li>
                  <a href="#" style={{ color: "#333", textDecoration: "none" }}>
                    Лотки и контейнеры
                  </a>
                </li>
                <li>
                  <a href="#" style={{ color: "#333", textDecoration: "none" }}>
                    Пленка
                  </a>
                </li>
                <li>
                  <a href="#" style={{ color: "#333", textDecoration: "none" }}>
                    Крышки из алюминиевой фольги
                  </a>
                </li>
                <li>
                  <a href="#" style={{ color: "#333", textDecoration: "none" }}>
                    Этикетки
                  </a>
                </li>
              </ul>
            </div>

            {/* О компании */}
            <div style={{ flex: "1 1 220px", minWidth: 220 }}>
              <h3 style={sectionTitleStyle}>
                О компании
                <span style={underlineStyle} />
              </h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                <li>
                  <a href="#" style={{ color: "#333", textDecoration: "none" }}>
                    О компании
                  </a>
                </li>
                <li>
                  <a href="#" style={{ color: "#333", textDecoration: "none" }}>
                    Заказать
                  </a>
                </li>
                <li>
                  <a href="#" style={{ color: "#333", textDecoration: "none" }}>
                    Партнеры
                  </a>
                </li>
                <li>
                  <a href="#" style={{ color: "#333", textDecoration: "none" }}>
                    Новости
                  </a>
                </li>
                <li>
                  <a href="#" style={{ color: "#333", textDecoration: "none" }}>
                    Карьера
                  </a>
                </li>
              </ul>
            </div>

            {/* Контакты */}
            <div style={{ flex: "1 1 220px", minWidth: 220 }}>
              <h3 style={sectionTitleStyle}>
                Контакты
                <span style={underlineStyle} />
              </h3>
              <address style={{ fontStyle: "normal", lineHeight: 1.5 }}>
                ООО «АМИТЕК», Московская обл., г. Щелково, ул. Центральная, д.
                17
                <br />
                Телефон:{" "}
                <a
                  href="tel:+74959731909"
                  style={{ color: "#333", textDecoration: "none" }}
                >
                  +7 (495) 973 19 09
                </a>
                <br />
                Моб.:{" "}
                <a
                  href="tel:+79154674002"
                  style={{ color: "#333", textDecoration: "none" }}
                >
                  +7 (915) 467 40 02
                </a>
                <br />
                Эл.почта.:{" "}
                <a
                  href="mailto:amitec-m@yandex.ru"
                  style={{ color: "#333", textDecoration: "none" }}
                >
                  amitec-m@yandex.ru
                </a>
                <br />
                <a
                  href="#"
                  style={{ color: "#3498db", textDecoration: "underline" }}
                >
                  Карта сайта
                </a>
              </address>
            </div>
          </div>
        </div>
      </footer>{" "}
      <div
        style={{
          padding: "10px 65px",
          backgroundColor: "black",
          color: "white",
          display: "flex",
          alignItems: "centre",
          justifyContent: "space-between",
        }}
      >
        <p style={{}}>
          © 2017–2025 Ameatec. Копирование материалов с сайта карается законом.
        </p>
        <p style={{}}>Разработано с любовью к коду.</p>
      </div>
    </>
  );
}
