"use client";

import React, { useState } from "react";
import { AdminApi } from "@/app/api/admin/api-utils";
import styles from "./LogoutButton.module.css";

const LogoutButton: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await AdminApi.logout();
    } catch (err) {
      console.error("Ошибка при logout:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handleLogout} disabled={loading} className={styles.button}>
      {loading ? "Выход..." : "Выйти"}
    </button>
  );
};

export default LogoutButton;
