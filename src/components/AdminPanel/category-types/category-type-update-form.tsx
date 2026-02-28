"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "../UI/Button";
import { DescriptionCategoryApi } from "@/app/api/description-category/DescriptionCategoryApi";
import { FullResponseCategoryTypes } from "@/app/api/category-types/interface/full-response-category-types.interface";
import { UpdateCategoryType } from "@/app/api/category-types/interface/update-category-type.interface";
import { DescriptionCategory } from "../brands/interface/description-category.interface";
import { CategoryTypesApi } from "@/app/api/category-types/categoryTypesApi";
import { CategoryTypeUpdateFormProps } from "./interface/category-type-update-form-props.interface";

export function CategoryTypeUpdateForm({
  category,
  onUpdated,
  onDeleted,
}: CategoryTypeUpdateFormProps) {
  const [fullCategory, setFullCategory] =
    useState<FullResponseCategoryTypes | null>(null);

  const [name, setName] = useState("");
  const [ozonId, setOzonId] = useState("");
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
  useEffect(() => {
    if (!category?.id) return;

    const fetchFull = async () => {
      try {
        const data = await CategoryTypesApi.getById(category.id);
        setFullCategory(data);
        setName(data.name ?? "");
        setOzonId(data.ozonId == null ? "" : String(data.ozonId));
        setDescriptionCategoryId(data.descriptionCategory?.[0] ?? null);
      } catch (e) {
        console.error("Ошибка загрузки типа категории", e);
      }
    };

    fetchFull();
  }, [category]);

  useEffect(() => {
    if (!successMessage) return;
    const timer = setTimeout(() => setSuccessMessage(null), 3000);
    return () => clearTimeout(timer);
  }, [successMessage]);

  const filtered = useMemo(
    () =>
      descCategories.filter((d) =>
        d.name.toLowerCase().includes(search.toLowerCase()),
      ),
    [descCategories, search],
  );

  const submit = async () => {
    if (!fullCategory) return;

    try {
      setLoading(true);
      setError(null);

      const payload: UpdateCategoryType = {};
 
      if (name.trim() !== fullCategory.name) {
        payload.name = name.trim();
      } 
      const parsedOzonId = ozonId.trim() === "" ? undefined : Number(ozonId);

      if (
        parsedOzonId !== undefined &&
        !Number.isNaN(parsedOzonId) &&
        parsedOzonId !== fullCategory.ozonId
      ) {
        payload.ozonId = parsedOzonId;
      } 
      const originalCategoryId = fullCategory.descriptionCategory?.[0] ?? null;

      if (descriptionCategoryId !== originalCategoryId) {
        payload.descriptionCategory =
          descriptionCategoryId === null ? [] : [descriptionCategoryId];
      }

      if (Object.keys(payload).length === 0) {
        setError("Нет изменений для сохранения");
        return;
      }

      const updated = await CategoryTypesApi.update(fullCategory.id, payload);
 
      setFullCategory(updated);
      setName(updated.name ?? "");
      setOzonId(updated.ozonId == null ? "" : String(updated.ozonId));
      setDescriptionCategoryId(updated.descriptionCategory?.[0] ?? null);

      setSuccessMessage("✔ Тип категории успешно обновлён!");
      await onUpdated();
    } catch (e: unknown) {
      if (e instanceof Error) setError(e.message);
      else setError("Ошибка обновления");
    } finally {
      setLoading(false);
    }
  };

  const remove = async () => {
    if (!fullCategory) return;
    if (!confirm("Удалить тип категории?")) return;

    try {
      setLoading(true);
      setError(null);

      await CategoryTypesApi.delete(fullCategory.id);
      await onUpdated();
      onDeleted?.();
    } catch (e: unknown) {
      if (e instanceof Error) setError(e.message);
      else setError("Ошибка удаления");
    } finally {
      setLoading(false);
    }
  };

  const productsCount = fullCategory?.products?.length ?? 0;

  return (
    <div className="space-y-3 border p-3 rounded relative">
      <h3 className="font-medium">Редактировать тип категории</h3>

      <div className="text-xs text-gray-500">Товаров: {productsCount}</div>

      <input
        className="input w-full"
        placeholder="Название"
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={loading}
      />

      <input
        className="input w-full"
        placeholder="Ozon ID"
        value={ozonId}
        onChange={(e) => setOzonId(e.target.value)}
        disabled={loading}
      />

      <div className="border p-2 rounded">
        <label className="font-medium">Категория описания (одна)</label>

        <input
          type="text"
          placeholder="Поиск категорий..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input my-2 w-full"
          disabled={loading}
        />

        <div className="flex flex-col max-h-40 overflow-y-auto border rounded p-1 gap-1"> 
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="updateDescriptionCategoryId"
              checked={descriptionCategoryId === null}
              onChange={() => setDescriptionCategoryId(null)}
              disabled={loading}
            />
            <span className="text-gray-600">Без категории</span>
          </label>

          {filtered.map((d) => (
            <label key={d.id} className="flex items-center gap-2">
              <input
                type="radio"
                name="updateDescriptionCategoryId"
                checked={descriptionCategoryId === d.id}
                onChange={() => setDescriptionCategoryId(d.id)}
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

      <div className="flex gap-2">
        <Button onClick={submit} disabled={loading}>
          {loading ? "Сохраняем..." : "Сохранить"}
        </Button>

        <Button variant="danger" onClick={remove} disabled={loading}>
          Удалить тип категории
        </Button>
      </div>

      {successMessage && (
        <div className="absolute top-0 right-0 mt-2 mr-2 px-3 py-1 bg-green-500 text-white rounded-full text-sm shadow-md">
          {successMessage}
        </div>
      )}
    </div>
  );
}
