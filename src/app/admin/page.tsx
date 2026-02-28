"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { AdminApi } from "../api/admin/api-utils";
import AdminPanel from "@/components/AdminPanel";

import styles from "./AdminPage.module.css";

export default function AdminPage() {
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const checkToken = async () => {
      const { valid } = await AdminApi.checkFreshToken();

      if (!valid) {
        await AdminApi.logout();
        return;
      }

      setChecked(true);
    };

    checkToken();
  }, [router]);

  if (!checked) {
    return (
      <div className={`${styles.fadeInUp} ${styles.container}`}>
        <h2>Проверка доступа...</h2>
      </div>
    );
  }

  return (
    <div className={styles.fadeInUp}>
      <AdminPanel />
    </div>
  );
}
