"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "../UI/Button";
import { DescriptionCategoryApi } from "@/app/api/description-category/DescriptionCategoryApi";
import { CreateCategoryType } from "@/app/api/category-types/interface/create-category-type.interface";
import { CategoryTypeCreateFormProps } from "./interface/category-type-create-form-props.interface";
import { DescriptionCategory } from "../brands/interface/description-category.interface";
import { CategoryTypesApi } from "@/app/api/category-types/categoryTypesApi";

export function CategoryTypeCreateForm({
  onCreated,
}: CategoryTypeCreateFormProps) {
  const [name, setName] = useState("");
  const [descriptionCategoryId, setDescriptionCategoryId] = useState<
    number | null
  >(null);
  const [descCategories, setDescCategories] = useState<DescriptionCategory[]>(
    [],
  );
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    DescriptionCategoryApi.getAll()
      .then(setDescCategories)
      .catch(() => setError("Не удалось загрузить категории описания"));
  }, []);

  const filtered = useMemo(
    () =>
      descCategories.filter((d) =>
        d.name.toLowerCase().includes(search.toLowerCase()),
      ),
    [descCategories, search],
  );

  useEffect(() => {
    if (!successMessage) return;
    const timer = setTimeout(() => setSuccessMessage(null), 3000);
    return () => clearTimeout(timer);
  }, [successMessage]);

  const submit = async () => {
    if (!name.trim()) return alert("Введите название Типа категории");
    try {
      setLoading(true);
      setError(null);

      const payload: CreateCategoryType = {
        name: name.trim(),
        ...(descriptionCategoryId
          ? { descriptionCategory: [descriptionCategoryId] }
          : {}),
      };

      await CategoryTypesApi.create(payload);
      await onCreated();

      setName("");
      setDescriptionCategoryId(null);
      setSearch("");
      setSuccessMessage("✔ Тип создан!");
    } catch (e: unknown) {
      if (e instanceof Error) setError(e.message);
      else setError("Ошибка создания");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3 border p-3 rounded relative">
      <h3 className="font-medium">Создать Тип категории</h3>

      <input
        className="input w-full"
        placeholder="Название"
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={loading}
      />

      <div className="mb-2 border p-2 rounded">
        <label className="font-medium">Подкатегория *</label>
        <input
          type="text"
          placeholder="Поиск категорий..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input my-2 w-full"
          disabled={loading}
        />
        <div className="flex flex-col max-h-40 overflow-y-auto border rounded p-1 gap-1">
          {filtered.map((d) => (
            <label key={d.id} className="flex items-center gap-2">
              <input
                type="radio"
                name="descriptionCategoryId"
                checked={descriptionCategoryId === d.id}
                onChange={() =>
                  setDescriptionCategoryId((prev) =>
                    prev === d.id ? null : d.id,
                  )
                }
                disabled={loading}
              />
              {d.name}
            </label>
          ))}
          {filtered.length === 0 && (
            <span className="text-sm text-gray-500">Ничего не найдено</span>
          )}
        </div>
      </div>

      {error && <div className="text-sm text-red-600">{error}</div>}

      <Button onClick={submit} disabled={loading}>
        {loading ? "Создаём..." : "Создать тип категории"}
      </Button>

      {successMessage && (
        <div className="absolute top-0 right-0 mt-2 mr-2 px-3 py-1 bg-green-500 text-white rounded-full text-sm shadow-md transition-opacity">
          {successMessage}
        </div>
      )}
    </div>
  );
}
