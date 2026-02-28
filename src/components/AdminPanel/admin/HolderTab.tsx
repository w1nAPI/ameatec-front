"use client";

import { useState, useEffect } from "react";
import { Field } from "../UI/Field";
import { Input } from "../UI/Input";
import { Button } from "../UI/Button";
import { AdminApi } from "@/app/api/admin/api-utils";
import { HolderTabProps } from "./interface/holder-tab-props.interface";
import { AxiosError } from 'axios';

export function HolderTab({ setMessage, role }: HolderTabProps) {
  const [holderForm, setHolderForm] = useState({
    id: "",
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [original, setOriginal] = useState({
    name: "",
    email: "",
  });
  const [loading, setLoading] = useState(false);

  const isHolder = role?.toLowerCase() === "holder";

  useEffect(() => {
    if (isHolder) {
      const storedId = localStorage.getItem("admin_id") || "";
      setHolderForm((s) => ({ ...s, id: storedId }));
      setOriginal((s) => ({ ...s, name: "", email: "" }));
    }
  }, [isHolder]);

  const handleHolderUpdate = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!holderForm.id) return setMessage("Нужен ID холдера");

    if (
      holderForm.password &&
      holderForm.password !== holderForm.confirmPassword
    ) {
      return setMessage("Пароли не совпадают");
    }

    const dto: Partial<{ name: string; email: string; password: string }> = {};

    if (holderForm.name.trim() && holderForm.name !== original.name) {
      dto.name = holderForm.name.trim();
    }

    if (holderForm.email.trim() && holderForm.email !== original.email) {
      dto.email = holderForm.email.trim();
    }

    if (holderForm.password.trim()) {
      dto.password = holderForm.password.trim();
    }

    if (Object.keys(dto).length === 0)
      return setMessage("Нет изменений для отправки");

    try {
      setLoading(true);
      await AdminApi.holderUpdate(holderForm.id, dto);
      setMessage("Холдер обновлён");
      setHolderForm((s) => ({ ...s, password: "", confirmPassword: "" }));
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        setMessage(err.response?.data?.message || "Ошибка обновления холдера");
      } else if (err instanceof Error) {
        setMessage(err.message || "Ошибка обновления холдера");
      } else {
        setMessage("Ошибка обновления холдера");
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isHolder) {
    return <p className="text-red-500">Недостаточно прав для редактирования</p>;
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-md max-w-lg">
      <h3 className="text-xl font-semibold mb-4">Обновление Холдерa</h3>

      <form onSubmit={handleHolderUpdate} className="grid grid-cols-1 gap-4">
        <Field label="ID холдера">
          <Input value={holderForm.id} disabled />
        </Field>

        <Field label="Имя">
          <Input
            value={holderForm.name}
            onChange={(e) =>
              setHolderForm((s) => ({ ...s, name: e.target.value }))
            }
            placeholder="Имя"
          />
        </Field>

        <Field label="Email">
          <Input
            type="email"
            value={holderForm.email}
            onChange={(e) =>
              setHolderForm((s) => ({ ...s, email: e.target.value }))
            }
            placeholder="Email"
          />
        </Field>

        <Field label="Новый пароль">
          <Input
            type="password"
            value={holderForm.password}
            onChange={(e) =>
              setHolderForm((s) => ({ ...s, password: e.target.value }))
            }
            placeholder="Новый пароль"
          />
        </Field>

        <Field label="Подтверждение пароля">
          <Input
            type="password"
            value={holderForm.confirmPassword}
            onChange={(e) =>
              setHolderForm((s) => ({ ...s, confirmPassword: e.target.value }))
            }
            placeholder="Подтверждение пароля"
          />
        </Field>

        <div className="flex gap-3 mt-2">
          <Button type="submit" disabled={loading}>
            {loading ? "Сохраняем..." : "Обновить"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              setHolderForm({
                id: holderForm.id,
                name: "",
                email: "",
                password: "",
                confirmPassword: "",
              })
            }
            disabled={loading}
          >
            Сбросить
          </Button>
        </div>
      </form>
    </div>
  );
}
