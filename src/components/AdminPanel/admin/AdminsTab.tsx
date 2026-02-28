"use client";

import { useState, useEffect } from "react";
import { Field } from "../UI/Field";
import { Input } from "../UI/Input";
import { Button } from "../UI/Button";
import { AdminApi } from "@/app/api/admin/api-utils";
import { AdminRole } from "@/app/api/admin/type/AdminRole.type";
import { AdminResponseData } from "@/app/api/admin/interface/admin-response-data.interface";
import { AdminsTabProps } from "./interface/admins-tab-props.interface";
import { AxiosError } from "axios";

export function AdminsTab({ setMessage, currentRole }: AdminsTabProps) {
  const [admins, setAdmins] = useState<AdminResponseData[]>([]);
  const [selected, setSelected] = useState<AdminResponseData | null>(null);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    role: "MODERATOR" as AdminRole,
  });
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const loadAdmins = async () => {
    try {
      setLoading(true);
      let data = await AdminApi.getAll();
      data = data.filter((a) => a.role !== "HOLDER");
      setAdmins(data);
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        setMessage(err.response?.data?.message || "Ошибка загрузки админов");
      } else {
        setMessage("Ошибка загрузки админов");
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    loadAdmins();
  }, []);

  const handleSelectAdmin = (a: AdminResponseData) => {
    setSelected(a);
    setEditForm({ name: a.name, email: a.email, role: a.role });
    setNewPassword("");
  };

  const canEdit =
    selected && (currentRole === "MODERATOR" || currentRole === "HOLDER");

  const handleUpdateAdmin = async (e?: React.FormEvent) => {
    e?.preventDefault();

    if (!canEdit || !selected) {
      setMessage("Нет прав для редактирования этого администратора");
      return;
    }

    try {
      setLoading(true);
      await AdminApi.update(selected.id, editForm);
      setMessage("Администратор обновлён");
      loadAdmins();
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        setMessage(
          err.response?.data?.message || "Ошибка обновления администратора",
        );
      } else if (err instanceof Error) {
        setMessage(err.message);
      } else {
        setMessage("Ошибка обновления администратора");
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async () => {
    if (!canEdit || !selected) {
      setMessage("Нет прав для смены пароля");
      return;
    }
    if (!newPassword) {
      setMessage("Введите новый пароль");
      return;
    }
    if (newPassword.length < 8) {
      setMessage("Пароль должен быть минимум 8 символов");
      return;
    }
    if (!confirm(`Сменить пароль для ${selected.name}?`)) return;

    try {
      setLoading(true);
      await AdminApi.update(selected.id, { password: newPassword });
      setMessage("Пароль успешно изменён");
      setNewPassword("");
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        setMessage(err.response?.data?.message || "Ошибка смены пароля");
      } else if (err instanceof Error) {
        setMessage(err.message);
      } else {
        setMessage("Ошибка смены пароля");
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAdmin = async (id: string) => {
    if (!canEdit) {
      setMessage("Нет прав для удаления");
      return;
    }
    if (!confirm("Удалить админа?")) return;

    try {
      setLoading(true);
      await AdminApi.delete(id);
      setMessage("Админ удалён");
      if (selected?.id === id) setSelected(null);
      loadAdmins();
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        setMessage(
          err.response?.data?.message || "Ошибка удаления администратора",
        );
      } else if (err instanceof Error) {
        setMessage(err.message);
      } else {
        setMessage("Ошибка удаления администратора");
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex flex-col gap-4">
      <div className="p-3 border rounded-lg bg-gray-50">
        <h4 className="font-medium mb-2">Список админов</h4>
        <div className="flex flex-col gap-2 max-h-[300px] overflow-auto">
          {admins.map((a) => (
            <div
              key={a.id}
              className="p-2 rounded hover:bg-white flex flex-col gap-2"
            >
              <div className="flex flex-col overflow-hidden">
                <div className="font-semibold truncate">{a.name}</div>
                <div className="text-xs text-gray-500 truncate">{a.email}</div>
              </div>
              <div className="flex gap-2">
                <Button
                  className="text-xs"
                  variant="outline"
                  onClick={() => handleSelectAdmin(a)}
                >
                  Открыть
                </Button>
                <Button
                  className="text-xs"
                  variant="danger"
                  onClick={() => handleDeleteAdmin(a.id)}
                >
                  Удалить
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="p-4 border rounded-lg bg-white overflow-auto">
        <h4 className="font-medium mb-3">Редактирование</h4>
        {!selected ? (
          <div className="text-sm text-gray-500">
            Выберите администратора сверху, чтобы редактировать.
          </div>
        ) : (
          <div className="flex flex-wrap gap-4 items-end">
            <form
              onSubmit={handleUpdateAdmin}
              className="flex gap-2 items-end flex-wrap"
            >
              <Field label="Имя">
                <Input
                  value={editForm.name}
                  onChange={(e) =>
                    setEditForm((s) => ({ ...s, name: e.target.value }))
                  }
                />
              </Field>
              <Field label="Email">
                <Input
                  value={editForm.email}
                  onChange={(e) =>
                    setEditForm((s) => ({ ...s, email: e.target.value }))
                  }
                />
              </Field>
              <Field label="Роль">
                <select
                  value={editForm.role}
                  onChange={(e) =>
                    setEditForm((s) => ({
                      ...s,
                      role: e.target.value as AdminRole,
                    }))
                  }
                  className="input"
                  disabled={!canEdit}
                >
                  <option value="MODERATOR">MODERATOR</option>
                  <option value="EDITOR">EDITOR</option>
                </select>
              </Field>
              <Button type="submit" disabled={!canEdit}>
                Сохранить
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setSelected(null);
                  setEditForm({ name: "", email: "", role: "MODERATOR" });
                }}
              >
                Отменить
              </Button>
            </form>
            <div className="flex gap-2 items-end flex-wrap">
              <Field label="Новый пароль">
                <Input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Введите новый пароль (мин 8 символов)"
                />
              </Field>
              <Button
                type="button"
                onClick={handleChangePassword}
                disabled={!canEdit || !newPassword}
              >
                Сменить пароль
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
