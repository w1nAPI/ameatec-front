"use client";

import { useCallback, useState } from "react";
import styles from "./HeaderSimple.module.css";
import Toast from "../Toast/Toast"

export default function HeaderSimple() {
  
  const phoneNumber = "+7 (495) 973 19 09";
  const [toastVisible, setToastVisible] = useState(false);

  const copyPhoneToClipboard = useCallback(() => {
    navigator.clipboard
      .writeText(phoneNumber)
      .then(() => {
        setToastVisible(true);
      })
      .catch(() => {
        setToastVisible(true);
      });
  }, [phoneNumber]);

  return (
    <div className={styles.headerSimple}>
      <div className={styles.logoBlock}>
        <img src="/logo.jpeg" alt="Ameatek" />
        <span className={styles.slogan}>
          Режущие инструменты для
          <br />
          пищевой промышленности
        </span>
      </div>

      <div className={styles.address}>
        Россия, Московская обл.
        <br />
        г. Щелково, ул. Центральная, д. 17
      </div>

      <ul className={styles.icons}>
        <li
          onClick={copyPhoneToClipboard}
          tabIndex={0}
          role="button"
          aria-label="Скопировать номер телефона"
          style={{ cursor: "pointer" }}
        >
          <img src="/phone.png" alt="Телефон" />
          <span>{phoneNumber}</span>
        </li>

        <li>
          <a href="mailto:amitec-m@yandex.ru" className={styles.email}>
            <img src="/envelope.png" alt="Почта" />
            <span>amitec-m@yandex.ru</span>
          </a>
        </li>
      </ul>

      <Toast
        message="Номер телефона скопирован в буфер обмена"
        visible={toastVisible}
        onClose={() => setToastVisible(false)}
      />
    </div>
  );
}
