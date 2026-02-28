"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "../UI/Button";
import { CategoryApi } from "@/app/api/category/categoryApi";
import { CategoryType } from "@/app/api/category/enum/category-type.enum";
import { CreateCategory } from "@/app/api/category/interface/create-category.interface";
import { getAdmin } from "@/app/api/getAuthHeaders";

export type SelectItem = { id: number; name: string };

export interface CategoryCreateFormProps {
  onCreated: () => Promise<void>;
  descriptionCategories: SelectItem[];
}

export function CategoryCreateForm({
  onCreated,
  descriptionCategories,
}: CategoryCreateFormProps) {
  const [name, setName] = useState("");
  const [type, setType] = useState<CategoryType>(CategoryType.CONTENT);
  const [file, setFile] = useState<File | null>(null);

  const [contentBlocks, setContentBlocks] = useState<SelectItem[]>([]);
  const [contentBlockIds, setContentBlockIds] = useState<number[]>([]);
  const [descriptionCategoryIds, setDescriptionCategoryIds] = useState<
    number[]
  >([]);

  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const switchType = (next: CategoryType) => {
    setType(next);
    if (next === CategoryType.SHOP) setContentBlockIds([]);
    if (next === CategoryType.CONTENT) setDescriptionCategoryIds([]);
  };

  const toggle = (id: number, kind: "content" | "desc") => {
    if (kind === "content") {
      setContentBlockIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
      );
      return;
    }
    setDescriptionCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return type === CategoryType.CONTENT
      ? contentBlocks.filter((x) => x.name.toLowerCase().includes(q))
      : descriptionCategories.filter((x) => x.name.toLowerCase().includes(q));
  }, [search, type, contentBlocks, descriptionCategories]);

  useEffect(() => {
    if (!successMessage) return;
    const t = setTimeout(() => setSuccessMessage(null), 3000);
    return () => clearTimeout(t);
  }, [successMessage]);

  const submit = async () => {
    if (!name.trim()) return alert("Введите название");
    if (!file) return alert("Изображение обязательно");

    const token = getAdmin();
    if (!token) return setError("Нет admin_token");

    try {
      setLoading(true);
      setError(null);

      const dto: CreateCategory = {
        name: name.trim(),
        type,
        contentBlocks: type === CategoryType.CONTENT ? contentBlockIds : [],
        descriptionCategories:
          type === CategoryType.SHOP ? descriptionCategoryIds : [],
      };

      await CategoryApi.create(dto, file, token);
      await onCreated();
      setSuccessMessage("✔ Создано!");

      setName("");
      setType(CategoryType.CONTENT);
      setFile(null);
      setSearch("");
      setContentBlockIds([]);
      setDescriptionCategoryIds([]);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Ошибка создания");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 border p-4 rounded-lg bg-white max-w-full relative">
      <h3 className="font-semibold text-lg">Создать категорию</h3> 
      <input
        className="input w-full"
        placeholder="Название"
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={loading}
      /> 
      <div className="grid grid-cols-2 gap-2 sm:gap-4">
        <Button
          variant={type === CategoryType.CONTENT ? "primary" : "outline"}
          onClick={() => switchType(CategoryType.CONTENT)}
          disabled={loading}
        >
          CONTENT
        </Button>
        <Button
          variant={type === CategoryType.SHOP ? "primary" : "outline"}
          onClick={() => switchType(CategoryType.SHOP)}
          disabled={loading}
        >
          SHOP
        </Button>
      </div> 
      <div className="border rounded p-3 space-y-2">
        <div className="text-sm font-medium">
          {type === CategoryType.CONTENT
            ? "Выберите Контент блоки *"
            : "Выберите Подкатегории *"}
        </div>

        <input
          className="input w-full"
          placeholder="Поиск..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          disabled={loading}
        />

        <div className="max-h-44 overflow-y-auto border rounded p-2 space-y-1">
          {filtered.map((item) => {
            const checked =
              type === CategoryType.CONTENT
                ? contentBlockIds.includes(item.id)
                : descriptionCategoryIds.includes(item.id);

            return (
              <label key={item.id} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    toggle(
                      item.id,
                      type === CategoryType.CONTENT ? "content" : "desc",
                    )
                  }
                  disabled={loading}
                />
                {item.name}
              </label>
            );
          })}
          {filtered.length === 0 && (
            <div className="text-xs text-gray-500">Ничего не найдено</div>
          )}
        </div>
      </div> 
      <div className="space-y-2">
        <div className="text-sm font-medium">Лого категории</div>

        <label className="block cursor-pointer">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 border-2 border-dashed rounded-lg hover:border-indigo-400 hover:bg-indigo-50 transition">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                ⬆
              </div>
              <div>
                <div className="text-sm font-medium">Загрузить изображение</div>
                <div className="text-xs text-gray-500">PNG, JPG или WEBP</div>
              </div>
            </div>
            <div className="text-xs text-gray-500 mt-2 sm:mt-0">
              {file ? file.name : "Файл не выбран"}
            </div>
          </div>

          <input
            type="file"
            className="hidden"
            accept="image/png, image/jpeg, image/webp"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            disabled={loading}
          />
        </label>

        {file && (
          <img
            src={URL.createObjectURL(file)}
            alt="preview"
            className="w-28 h-28 object-cover rounded-lg border mt-2"
            onError={(e) => {
              const img = e.currentTarget as HTMLImageElement;
              img.src = "/placeholder.png";
            }}
          />
        )}
      </div>

      {error && <div className="text-sm text-red-600">{error}</div>}

      <Button className="w-full mt-2" onClick={submit} disabled={loading}>
        {loading ? "Создаём..." : "Создать категорию"}
      </Button> 
      {successMessage && (
        <div className="absolute top-0 right-0 mt-2 mr-2 px-3 py-1 bg-green-500 text-white rounded-full text-sm shadow-md transition-opacity">
          {successMessage}
        </div>
      )}
    </div>
  );
}
