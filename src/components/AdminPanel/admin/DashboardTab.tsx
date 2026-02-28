"use client";

import { useState } from "react";
import { Field } from "../UI/Field";
import { Input } from "../UI/Input";
import { Button } from "../UI/Button";
import { AdminRole } from "@/app/api/admin/type/AdminRole.type";
import { AdminApi } from "@/app/api/admin/api-utils";
import { DashboardTabProps } from "./interface/dashboard-tab-props.interface";
import { AxiosError } from 'axios';

export function DashboardTab({
  setMessage,
  refreshAdmins,
  adminRole,
}: DashboardTabProps) {
  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "MODERATOR" as AdminRole,
  });
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e?: React.FormEvent) => {
    e?.preventDefault();

    if (!adminRole || !["HOLDER", "MODERATOR"].includes(adminRole)) {
      setMessage("У вас нет прав для регистрации админов");
      return;
    }

    try {
      setLoading(true);
      const data = await AdminApi.register({
        name: registerForm.name,
        email: registerForm.email,
        password: registerForm.password,
        role: registerForm.role,
      });
      setMessage(`Админ ${data.name} успешно зарегистрирован`);
      setRegisterForm({ name: "", email: "", password: "", role: "MODERATOR" });
      refreshAdmins();
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        setMessage(err.response?.data?.message || "Ошибка регистрации");
      } else if (err instanceof Error) {
        setMessage(err.message || "Ошибка регистрации");
      } else {
        setMessage("Ошибка регистрации");
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!adminRole) {
    return (
      <div className="p-4 border rounded-lg bg-gray-50 text-gray-500">
        Загрузка роли администратора...
      </div>
    );
  }

  if (!["HOLDER", "MODERATOR"].includes(adminRole)) {
    return (
      <div className="p-4 border rounded-lg bg-gray-50 text-gray-500">
        У вас нет прав для регистрации администраторов.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6">
      <section className="p-4 border rounded-lg bg-gray-50">
        <h3 className="font-semibold mb-3">
          Регистрация нового администратора
        </h3>
        <form onSubmit={handleRegister} className="flex flex-col gap-3">
          <Field label="Имя">
            <Input
              value={registerForm.name}
              onChange={(e) =>
                setRegisterForm((s) => ({ ...s, name: e.target.value }))
              }
              placeholder="Имя"
            />
          </Field>
          <Field label="Email">
            <Input
              value={registerForm.email}
              onChange={(e) =>
                setRegisterForm((s) => ({ ...s, email: e.target.value }))
              }
              placeholder="Email"
            />
          </Field>
          <Field label="Пароль">
            <Input
              type="password"
              value={registerForm.password}
              onChange={(e) =>
                setRegisterForm((s) => ({ ...s, password: e.target.value }))
              }
              placeholder="Пароль"
            />
          </Field>
          <Field label="Роль">
            <select
              value={registerForm.role}
              onChange={(e) =>
                setRegisterForm((s) => ({
                  ...s,
                  role: e.target.value as AdminRole,
                }))
              }
              className="input"
            >
              <option value="MODERATOR">MODERATOR</option>
              <option value="HOLDER">HOLDER</option>
              <option value="EDITOR">EDITOR</option>
            </select>
          </Field>

          <Button type="submit" disabled={loading}>
            Зарегистрировать
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              setRegisterForm({
                name: "",
                email: "",
                password: "",
                role: "MODERATOR",
              })
            }
          >
            Сброс
          </Button>
        </form>
      </section>
    </div>
  );
}
