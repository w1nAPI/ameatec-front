"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "../UI/Button";
import { CategoryApi } from "@/app/api/category/categoryApi";
import { ContentBlockApi } from "@/app/api/content-block/ContentBlockApi";
import { DescriptionCategoryApi } from "@/app/api/description-category/DescriptionCategoryApi";
import { CategoryType } from "@/app/api/category/enum/category-type.enum";
import { ResponseCategory } from "@/app/api/category/interface/response-category.interface";
import { imageEndpoints } from "@/app/api/config";
import { getAdmin } from "@/app/api/getAuthHeaders";
import { UpdateCategory } from "@/app/api/category/interface/update-category.interface";

export type SelectItem = { id: number; name: string };

interface CategoryUpdateFormProps {
  category: ResponseCategory;
  onUpdated: () => Promise<void>;
  onDeleted: () => void;
}

const PLACEHOLDER = "/placeholder.png";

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
  const sa = [...a].sort((x, y) => x - y);
  const sb = [...b].sort((x, y) => x - y);
  return sa.every((v, i) => v === sb[i]);
}

export function CategoryUpdateForm({
  category,
  onUpdated,
  onDeleted,
}: CategoryUpdateFormProps) {
  const [name, setName] = useState(category.name);
  const [type, setType] = useState<CategoryType | undefined>(category.type);
  const [image, setImage] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [contentBlocks, setContentBlocks] = useState<SelectItem[]>([]);
  const [descriptionCategories, setDescriptionCategories] = useState<
    SelectItem[]
  >([]);

  const [contentBlockIds, setContentBlockIds] = useState<number[]>(
    category.contentBlocks?.map((b) => b.id) ?? [],
  );

  const [descriptionCategoryIds, setDescriptionCategoryIds] = useState<
    number[]
  >(category.descriptionCategories?.map((c) => c.id) ?? []);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setName(category.name);
    setType(category.type); // заменяешь на дефолтное значение CategoryType
    setImage(null);
    setContentBlockIds(category.contentBlocks?.map((b) => b.id) ?? []);
    setDescriptionCategoryIds(
      category.descriptionCategories?.map((c) => c.id) ?? [],
    );
  }, [category]);
  useEffect(() => {
    ContentBlockApi.getAllWithoutCategory().then(
      (data: { id: number; name?: string; title?: string }[]) => {
        const fetched = data.map((x) => ({
          id: x.id,
          name: x.name || x.title || `#${x.id}`,
        }));

        const existing =
          category.contentBlocks?.map((b) => ({
            id: b.id,
            name: b.title || b.title || `#${b.id}`,
          })) ?? [];

        setContentBlocks(mergeLists(fetched, existing));
      },
    );
  }, [category.contentBlocks]);
  useEffect(() => {
    DescriptionCategoryApi.getAllWithoutCategory().then(
      (data: { id: number; name?: string; title?: string }[]) => {
        const fetched = data.map((x) => ({
          id: x.id,
          name: x.name || x.title || `#${x.id}`,
        }));

        const existing =
          category.descriptionCategories?.map((c) => ({
            id: c.id,
            name: c.name || c.name || `#${c.id}`,
          })) ?? [];

        setDescriptionCategories(mergeLists(fetched, existing));
      },
    );
  }, [category.descriptionCategories]);
  const toggle = (id: number, kind: "content" | "desc") => {
    if (kind === "content") {
      setContentBlockIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
      );
    } else {
      setDescriptionCategoryIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
      );
    }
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

    const token = getAdmin();
    if (!token) return setError("Нет admin_token");

    try {
      setLoading(true);
      setError(null);

      const payload: Partial<UpdateCategory> = {};

      if (name.trim() !== category.name) payload.name = name.trim();
      if (type !== category.type) payload.type = type;

      const origContent = category.contentBlocks?.map((b) => b.id) ?? [];
      if (
        type === CategoryType.CONTENT &&
        !arraysEqualUnordered(contentBlockIds, origContent)
      ) {
        payload.contentBlocks = contentBlockIds;
      }

      const origDesc = category.descriptionCategories?.map((c) => c.id) ?? [];
      if (
        type === CategoryType.SHOP &&
        !arraysEqualUnordered(descriptionCategoryIds, origDesc)
      ) {
        payload.descriptionCategories = descriptionCategoryIds;
      }
      await CategoryApi.update(category.id, payload, image || null, token);

      await onUpdated();
      setSuccessMessage("✔ Обновлено!");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Ошибка обновления");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    const token = getAdmin();
    if (!token) return setError("Нет admin_token");

    if (!window.confirm(`Удалить категорию "${category.name}"?`)) return;

    try {
      setLoading(true);
      setError(null);

      await CategoryApi.delete(category.id, token);

      await onUpdated();
      onDeleted();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Ошибка удаления");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 border p-4 rounded-lg bg-white max-w-full relative">
      <h3 className="font-semibold text-lg">Редактировать категорию</h3>
      <input
        className="input w-full"
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={loading}
      />
      <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 gap-2">
        <div className="w-20 h-20 border border-gray-300 rounded overflow-hidden flex-shrink-0">
          <img
            src={
              image
                ? URL.createObjectURL(image)
                : category.image
                  ? imageEndpoints.category(category.image)
                  : PLACEHOLDER
            }
            alt="Иконка категории"
            className="w-full h-full object-cover"
          />
        </div>

        <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded shadow-sm text-sm text-gray-700 self-start">
          Выбрать иконку
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.[0]) setImage(e.target.files[0]);
            }}
            disabled={loading}
          />
        </label>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:gap-4">
        <Button
          variant={type === CategoryType.CONTENT ? "primary" : "outline"}
          onClick={() => setType(CategoryType.CONTENT)}
          disabled={loading}
        >
          CONTENT
        </Button>
        <Button
          variant={type === CategoryType.SHOP ? "primary" : "outline"}
          onClick={() => setType(CategoryType.SHOP)}
          disabled={loading}
        >
          SHOP
        </Button>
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
            <label key={item.id} className="flex items-center gap-2">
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
      </div>
      {error && <div className="text-sm text-red-600">{error}</div>}
      <div className="flex flex-wrap gap-2">
        <Button
          onClick={submit}
          disabled={loading}
          className="flex-1 min-w-[100px]"
        >
          {loading ? "Сохраняем..." : "Сохранить"}
        </Button>
        <Button
          onClick={handleDelete}
          disabled={loading}
          className="flex-1 min-w-[100px]"
        >
          Удалить
        </Button>
        <Button
          variant="outline"
          onClick={onDeleted}
          disabled={loading}
          className="flex-1 min-w-[100px]"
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
