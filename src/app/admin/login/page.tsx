"use client";

import { useEffect, useState } from "react";
import { Lock, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { AdminApi } from "@/app/api/admin/api-utils";
import styles from "./AdminLoginPage.module.css";
import { getAdmin } from "@/app/api/getAuthHeaders";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const token = getAdmin();
    if (token) {
      router.replace("/admin");
    } else {
      setChecked(true);
    }
  }, [router]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await AdminApi.login({ email, password });
      if (!res?.accessToken) throw new Error("Не удалось получить токен");
      router.replace("/admin");
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data
          ?.message ??
        (err instanceof Error ? err.message : undefined) ??
        "Ошибка авторизации";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (!checked) return null;

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.avatar}>
            <Lock className={styles.icon} />
          </div>
          <h1 className={styles.title}>Admin Panel</h1>
          <p className={styles.subtitle}>Вход в систему</p>
        </div>

        <form onSubmit={onSubmit} className={styles.form}>
          <div className={styles.inputWrapper}>
            <User className={styles.inputIcon} />
            <input
              type="text"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={styles.input}
            />
          </div>

          <div className={styles.inputWrapper}>
            <Lock className={styles.inputIcon} />
            <input
              type="password"
              placeholder="Пароль"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={styles.input}
            />
          </div>

          {error && <div className={styles.error}>{error}</div>}

          <button type="submit" disabled={loading} className={styles.submit}>
            {loading ? "Вход..." : "Войти"}
          </button>
        </form>

        <div className={styles.footer}>
          © {new Date().getFullYear()} Ameteac.ru
        </div>
      </div>
    </div>
  );
}
