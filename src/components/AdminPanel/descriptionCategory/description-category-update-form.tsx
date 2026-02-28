"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "../UI/Button";
import { DescriptionCategoryApi } from "@/app/api/description-category/DescriptionCategoryApi";
import { UpdateDescriptionCategory } from "@/app/api/description-category/interface/update-description-category.interface";
import { CategoryApi } from "@/app/api/category/categoryApi";
import { CategoryTypesApi } from "@/app/api/category-types/categoryTypesApi";
import { Props } from "./interface/props.interface";

export type SelectItem = { id: number; name: string; type?: string };

function mergeLists(fetched: SelectItem[], existing: SelectItem[]) {
  const map = new Map<number, SelectItem>();
  fetched.forEach((it) => map.set(it.id, it));
  existing.forEach((it) => {
    if (!map.has(it.id)) map.set(it.id, it);
  });
  return Array.from(map.values());
}

function arraysEqualUnordered(a: number[], b: number[]) {
  if (a.length !== b.length) return false;
  const setB = new Set(b);
  return a.every((x) => setB.has(x));
}

export function DescriptionCategoryUpdateForm({
  item,
  onUpdated,
  onDeleted,
}: Props) {
  const [name, setName] = useState(item.name);
  const [description, setDescription] = useState(item.description ?? "");
  const [ozonId, setOzonId] = useState(item.ozonId ? String(item.ozonId) : "");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(
    item.categoryId ?? null,
  );
  const [typeIds, setTypeIds] = useState<number[]>(item.categoryTypes ?? []);

  const [allCategories, setAllCategories] = useState<SelectItem[]>([]);
  const [allTypes, setAllTypes] = useState<SelectItem[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const searchRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setName(item.name);
    setDescription(item.description ?? "");
    setOzonId(item.ozonId ? String(item.ozonId) : "");
    setSelectedCategory(item.categoryId ?? null);
    setTypeIds(item.categoryTypes ?? []);
  }, [item]);

  useEffect(() => {
    const load = async () => {
      try {
        const [categoriesData, unlinkedTypes] = await Promise.all([
          CategoryApi.getAll(),
          CategoryTypesApi.getUnlinked(),
        ]);

        const selectedTypesFull =
          typeIds.length > 0 ? await CategoryTypesApi.getByIds(typeIds) : [];

        setAllCategories(categoriesData);
        setAllTypes(mergeLists(unlinkedTypes, selectedTypesFull));
      } catch (err) {
        console.error("Ошибка загрузки", err);
      }
    };
    load();
  }, [typeIds]);

  useEffect(() => {
    searchRef.current?.focus();
  }, []);

  const toggleArray = (
    id: number,
    array: number[],
    setter: (v: number[]) => void,
  ) => {
    setter(array.includes(id) ? array.filter((x) => x !== id) : [...array, id]);
  };

  const filteredItems = useMemo(() => {
    const q = search.toLowerCase();
    return allCategories
      .filter((c) => c.type === "SHOP")
      .filter((c) => c.name.toLowerCase().includes(q));
  }, [search, allCategories]);

  const submit = async () => {
    if (!name.trim()) return alert("Введите название");

    setLoading(true);
    setError(null);

    try {
      const payload: UpdateDescriptionCategory = {};

      if ((selectedCategory ?? 0) !== (item.categoryId ?? 0)) {
        payload.categories = selectedCategory === null ? 0 : selectedCategory;
      }

      if (name.trim() !== item.name) payload.name = name.trim();
      if (description !== item.description)
        payload.description = description || null;
      if (ozonId !== String(item.ozonId ?? ""))
        payload.ozonId = ozonId.trim() ? Number(ozonId) : null;

      const originalTypeIds = item.categoryTypes ?? [];
      if (!arraysEqualUnordered(typeIds, originalTypeIds)) {
        payload.categoryTypes = typeIds;
      }

      await DescriptionCategoryApi.update(item.id, payload);
      await onUpdated();

      setSuccessMessage("✔ Обновлено!");
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Ошибка обновления");
    } finally {
      setLoading(false);
    }
  };

  const remove = async () => {
    if (!window.confirm(`Удалить description category "${item.name}"?`)) return;

    setLoading(true);
    setError(null);

    try {
      await DescriptionCategoryApi.delete(item.id);
      await onUpdated();
      onDeleted?.();

      setSuccessMessage("✔ Удалено!");
      setTimeout(() => setSuccessMessage(null), 3000);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Ошибка удаления");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 p-4 rounded-xl bg-white border shadow-sm relative">
      <h3 className="font-semibold text-lg">Редактировать Подкатегорию</h3>

      <input
        className="input w-full px-3 py-2 rounded border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        placeholder="Название"
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={loading}
      />

      <textarea
        className="input w-full px-3 py-2 rounded border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none h-24"
        placeholder="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        disabled={loading}
      />
      <label className="font-medium block mb-2">Озон ID</label>
      <input
        className="input w-full px-3 py-2 rounded border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        placeholder="Ozon ID"
        value={ozonId}
        onChange={(e) => setOzonId(e.target.value)}
        disabled={loading}
      />
      <label className="font-medium block mb-2">Категория</label>
      <input
        ref={searchRef}
        className="input w-full px-3 py-2 my-2 rounded border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        placeholder="Поиск категории..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        disabled={loading}
      />

      <div
        className="max-h-40 overflow-y-auto border border-gray-200 rounded p-2 space-y-2"
        role="radiogroup"
        aria-label="Категория"
      >
        {filteredItems.map((c) => {
          const isSelected = selectedCategory === c.id;
          return (
            <label
              key={c.id}
              className={`flex items-center gap-3 text-sm cursor-pointer p-2 rounded transition ${
                isSelected
                  ? "bg-blue-50 border border-blue-300"
                  : "hover:bg-gray-50"
              }`}
              role="radio"
              aria-checked={isSelected}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === " " || e.key === "Enter") {
                  e.preventDefault();
                  setSelectedCategory(c.id);
                }
              }}
            >
              <input
                type="radio"
                name="category"
                checked={isSelected}
                onChange={() => setSelectedCategory(c.id)}
                className="w-4 h-4"
                disabled={loading}
                aria-hidden
              />
              <span className="truncate">{c.name}</span>
            </label>
          );
        })}

        <label
          className={`flex items-center gap-3 text-sm cursor-pointer p-2 rounded transition ${
            selectedCategory === null
              ? "bg-blue-50 border border-blue-300"
              : "hover:bg-gray-50"
          }`}
          role="radio"
          aria-checked={selectedCategory === null}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault();
              setSelectedCategory(null);
            }
          }}
        >
          <input
            type="radio"
            name="category"
            checked={selectedCategory === null}
            onChange={() => setSelectedCategory(null)}
            className="w-4 h-4"
            disabled={loading}
            aria-hidden
          />
          <span>Без категории</span>
        </label>
      </div>

      <label className="font-medium block mb-2">Типы </label>
      <div className="flex flex-wrap gap-2 mt-2">
        {allTypes.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => toggleArray(t.id, typeIds, setTypeIds)}
            className={`px-3 py-1 rounded-full text-sm transition ${
              typeIds.includes(t.id)
                ? "bg-blue-500 text-white border border-blue-500"
                : "bg-gray-100 border border-gray-300 hover:bg-gray-200"
            }`}
            disabled={loading}
          >
            {t.name}
          </button>
        ))}
      </div>

      {error && <div className="text-sm text-red-600 mt-1">{error}</div>}

      <div className="flex flex-col sm:flex-row gap-2 mt-3">
        <Button onClick={submit} disabled={loading} className="flex-1">
          {loading ? "Сохраняем..." : "Сохранить"}
        </Button>

        <Button
          onClick={remove}
          disabled={loading}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white border border-red-500 rounded transition"
        >
          Удалить
        </Button>

        <Button
          variant="outline"
          onClick={onDeleted}
          disabled={loading}
          className="flex-1"
        >
          Отмена
        </Button>
      </div>

      {successMessage && (
        <div className="absolute top-0 right-0 mt-2 mr-2 px-3 py-1 bg-green-500 text-white rounded-full text-sm shadow-md transition-opacity">
          {successMessage}
        </div>
      )}
    </div>
  );
}
