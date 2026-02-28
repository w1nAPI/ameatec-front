import { useEffect } from "react";
import styles from "./Toast.module.css";
import { ToastProps } from "@/components/CatalogDropdown/types/Toast";

export default function Toast({
  message,
  visible,
  duration = 2500,
  onClose,
}: ToastProps) {
  useEffect(() => {
    if (!visible) return;

    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [visible, duration, onClose]);

  return (
    <div
      className={`${styles.toast} ${visible ? styles.show : ""}`}
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
    >
      {message}
    </div>
  );
}
