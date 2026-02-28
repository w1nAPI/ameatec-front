"use client";

import { useEffect, useRef, useState } from "react";
import { imageEndpoints } from "../api/config";
import { ResponseCertificate } from "../api/certificate/interface/response-certificate.interface";
import { CertificateApi } from "../api/certificate/certificateApi";
import styles from "./CertificatesPage.module.css";
import ModalPortal from "./ModalPortal";

function smoothScrollToCenter(el: HTMLElement): Promise<void> {
  return new Promise((resolve) => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const rect = el.getBoundingClientRect();
    const targetTop = Math.max(
      0,
      window.scrollY + rect.top - (window.innerHeight - rect.height) / 2,
    );

    if (reducedMotion) {
      window.scrollTo({ top: targetTop });
      resolve();
      return;
    }

    let finished = false;
    let rafId = 0;
    let timer = 0;

    const finish = () => {
      if (finished) return;
      finished = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (timer) window.clearTimeout(timer);
      window.removeEventListener("scrollend", onScrollEnd as EventListener);
      resolve();
    };

    const onScrollEnd = () => finish();

    if ("onscrollend" in window) {
      window.addEventListener("scrollend", onScrollEnd as EventListener, {
        once: true,
      });
    }

    let stableFrames = 0;
    const check = () => {
      if (Math.abs(window.scrollY - targetTop) < 2) stableFrames += 1;
      else stableFrames = 0;

      if (stableFrames >= 6) {
        finish();
        return;
      }

      rafId = requestAnimationFrame(check);
    };

    rafId = requestAnimationFrame(check);
    timer = window.setTimeout(finish, 1400);
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  });
}

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<ResponseCertificate[]>([]);
  const [selectedCert, setSelectedCert] = useState<ResponseCertificate | null>(
    null,
  );

  useEffect(() => {
    let mounted = true;
    CertificateApi.getAll()
      .then((data) => {
        if (mounted) setCertificates(data);
      })
      .catch((err) => console.error("Ошибка загрузки сертификатов", err));

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const prev = document.body.style.overflow;
    if (selectedCert) document.body.style.overflow = "hidden";

    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onEsc);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onEsc);
    };
  }, [selectedCert]);

  const openCertificate = async (
    cert: ResponseCertificate,
    cardEl: HTMLDivElement | null,
  ) => {
    if (cardEl) {
      await smoothScrollToCenter(cardEl);
    }
    setSelectedCert(cert);
  };

  return (
    <div className={styles.gradientBackend}>
      <div className={styles.content}>
        <div className="mb-4 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">Сертификаты</h1>
          <div className="mx-auto mt-2 h-1 w-[18.75rem] rounded-full bg-[#1787E7]" />
        </div>

        <div className="mx-auto mb-8 max-w-4xl text-center text-lg leading-relaxed md:text-xl">
          Мы являемся дистрибьютором и представителем многих мировых брендов.
          Наше предложение охватывает более 20 000 товаров, среди которых наши
          клиенты смогут найти требуемые позиции. В нашей линейке представлена
          продукция многих известных производителей.
        </div>

        <div className={styles.certGrid}>
          {certificates.map((cert) => (
            <CertificateCard
              key={cert.id}
              certificate={cert}
              onClick={(el) => void openCertificate(cert, el)}
            />
          ))}
        </div>
      </div>

      {selectedCert && (
        <ModalPortal>
          <div
            className="fixed inset-0 z-[2147483647] grid place-items-center bg-black/80 p-4"
            onClick={() => setSelectedCert(null)}
          >
            <div
              className={styles.popupContent}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={imageEndpoints.certificate(selectedCert.image)}
                alt={selectedCert.title}
                className={styles.popupImage}
                onError={(e) => (e.currentTarget.src = "/placeholder.png")}
              />
            </div>
          </div>
        </ModalPortal>
      )}
    </div>
  );
}

function CertificateCard({
  certificate,
  onClick,
}: {
  certificate: ResponseCertificate;
  onClick: (el: HTMLDivElement | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      onClick={() => onClick(ref.current)}
      className={styles.certCard}
    >
      <img
        src={imageEndpoints.certificate(certificate.image)}
        alt={certificate.title}
        className={styles.certImage}
        onError={(e) => (e.currentTarget.src = "/placeholder.png")}
      />
    </div>
  );
}
