"use client";

import { useState, useEffect } from "react";
import { Button } from "../UI/Button";
import { DescriptionCategoryApi } from "@/app/api/description-category/DescriptionCategoryApi";
import { CreateDescriptionCategory } from "@/app/api/description-category/interface/create-description-category.interface";
import { ResponseCategory } from "@/app/api/category/interface/response-category.interface";
import { ResponseCategoryTypes } from "@/app/api/category-types/interface/response-category-types.interface";

export function DescriptionCategoryCreateForm(props: {
  onCreated: () => Promise<void>;
  categories: ResponseCategory[];
  unlinkedTypes: ResponseCategoryTypes[];
}) {
  const { onCreated, categories, unlinkedTypes } = props;

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [types, setTypes] = useState<number[]>([]);
  const [category, setCategory] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (types.length === 0) return;
    const availableIds = new Set(unlinkedTypes.map((t) => t.id));
    const newSelected = types.filter((id) => availableIds.has(id));
    if (newSelected.length !== types.length) setTypes(newSelected);
  }, [unlinkedTypes, types]);

  const toggleType = (id: number) => {
    setTypes((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const submit = async () => {
    if (!name.trim()) {
      alert("Название не может быть пустым!");
      return;
    }

    setLoading(true);
    try {
      const payload: CreateDescriptionCategory = {
        name: name.trim(),
        description: description.trim() || null,
        categories: category ?? null,
        categoryTypes: types.length > 0 ? types : null,
      };
      await DescriptionCategoryApi.create(payload);
      await onCreated();

      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);

      setName("");
      setDescription("");
      setTypes([]);
      setCategory(null);
    } catch (err) {
      console.error("Create error", err);
      alert("Ошибка при создании");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 border p-6 rounded-lg shadow-sm bg-white relative">
      <h3 className="text-lg font-semibold">Создать Подкатегорию</h3>

      <input
        className="input w-full"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Название"
      />

      <textarea
        className="input w-full resize-none h-20"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Описание"
      />

      <div className="mb-4">
        <label className="font-medium block mb-1">Категория *</label>
        <select
          className="input w-full cursor-pointer focus:ring-2 focus:ring-blue-400 transition"
          value={category ?? ""}
          onChange={(e) => setCategory(Number(e.target.value) || null)}
        >
          <option value="">Без категории</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <label className="font-medium block mb-2">Типы *</label>
        <div className="flex flex-wrap gap-2">
          {unlinkedTypes.length === 0 && (
            <div className="text-sm text-gray-500">Свободных типов нет</div>
          )}
          {unlinkedTypes.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => toggleType(t.id)}
              className={`px-3 py-1 rounded-full border transition ${
                types.includes(t.id)
                  ? "bg-blue-500 text-white border-blue-500"
                  : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <Button onClick={submit} disabled={loading}>
        {loading ? "Создаём..." : "Создать"}
      </Button>

      {success && (
        <div className="absolute top-0 right-0 mt-2 mr-2 px-3 py-1 bg-green-500 text-white rounded-full text-sm shadow-md transition-opacity">
          ✔ Создано!
        </div>
      )}
    </div>
  );
}
