"use client";

import { useCallback, useState, useEffect } from "react";
import styles from "./HeaderSimple.module.css";
import Toast from "../Toast/Toast";
import Link from "next/link";
import Image from "next/image";

export default function HeaderSimple() {
  const phoneNumber = "+7 (495) 973 19 09";
  const [toastVisible, setToastVisible] = useState(false);

  const copyPhoneToClipboard = useCallback(() => {
    navigator.clipboard
      .writeText(phoneNumber)
      .then(() => setToastVisible(true))
      .catch(() => setToastVisible(true));
  }, [phoneNumber]);

  useEffect(() => {
    const docEl = document.documentElement;
    const originalOverflow = docEl.style.overflowX || "";

    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const onResize = () => {
      docEl.style.overflowX = "hidden";
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        docEl.style.overflowX = originalOverflow;
      }, 250);
    };

    window.addEventListener("resize", onResize);

    onResize();

    return () => {
      window.removeEventListener("resize", onResize);
      if (timeoutId) clearTimeout(timeoutId);
      docEl.style.overflowX = originalOverflow;
    };
  }, []);

  return (
    <div className={styles.headerSimple}>
      <div className={styles.logoBlock}>
        <Link href="/">
          <Image
            src="/logo.jpeg"
            alt="Ameatek"
            width={160}
            height={70}
            className={styles.logoImg}
            priority
          />
        </Link>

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
          className={styles.iconItem}
        >
          <Image
            src="/phone.png"
            alt="Телефон"
            width={24}
            height={24}
            className={styles.iconImg}
          />
          <span className={styles.iconText}>{phoneNumber}</span>
        </li>

        <li className={styles.iconItem}>
          <a href="mailto:amitec-m@yandex.ru" className={styles.email}>
            <Image
              className={styles.iconImg}
              src="/envelope.png"
              alt="Почта"
              width={24}
              height={24}
            />
            <span className={styles.iconText}>amitec-m@yandex.ru</span>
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
