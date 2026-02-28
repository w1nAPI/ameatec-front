"use client";

import { useEffect, useMemo, useState } from "react";
import { BrandApi } from "@/app/api/brand/brandApi";
import { Button } from "../UI/Button";
import { DescriptionCategoryApi } from "@/app/api/description-category/DescriptionCategoryApi";
import { DescriptionCategory } from "./interface/description-category.interface";
import { CreateBrandInterface } from "@/app/api/brand/interface/create-brand.interface";
import { BrandCreateFormProps } from "./interface/brand-create-form-props.interface";

export function BrandCreateForm({ onCreated }: BrandCreateFormProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [slogan, setSlogan] = useState("");
  const [color, setColor] = useState("#000000");
  const [image, setImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [descriptionCategoryIds, setDescriptionCategoryIds] = useState<
    number[]
  >([]);
  const [descCategories, setDescCategories] = useState<DescriptionCategory[]>(
    [],
  );
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const placeholderImage = "/placeholder.png";

  useEffect(() => {
    DescriptionCategoryApi.getAll()
      .then(setDescCategories)
      .catch(() => setError("Не удалось загрузить категории описания"));
  }, []);
  useEffect(() => {
    if (!image) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(image);
    setPreviewUrl(url);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [image]);
  useEffect(() => {
    if (!successMessage) return;
    const t = setTimeout(() => setSuccessMessage(null), 3000);
    return () => clearTimeout(t);
  }, [successMessage]);

  const presetColors = [
    "#000000",
    "#111827",
    "#374151",
    "#6b7280",
    "#9ca3af",
    "#d1d5db",
    "#f3f4f6",
    "#ffffff",
    "#7f1d1d",
    "#b91c1c",
    "#ef4444",
    "#f87171",
    "#fca5a5",
    "#be185d",
    "#ec4899",
    "#f472b6",
    "#9a3412",
    "#ea580c",
    "#f97316",
    "#fb923c",
    "#f59e0b",
    "#fbbf24",
    "#eab308",
    "#fde047",
    "#064e3b",
    "#065f46",
    "#047857",
    "#10b981",
    "#34d399",
    "#6ee7b7",
    "#22c55e",
    "#84cc16",
    "#0c4a6e",
    "#0369a1",
    "#0284c7",
    "#0ea5e9",
    "#38bdf8",
    "#3b82f6",
    "#2563eb",
    "#1e40af",
    "#4c1d95",
    "#6d28d9",
    "#7c3aed",
    "#8b5cf6",
    "#a78bfa",
    "#c084fc",
    "#9333ea",
    "#d946ef",
    "#0f766e",
    "#14b8a6",
    "#2dd4bf",
    "#5eead4",
    "#78350f",
    "#92400e",
    "#a16207",
    "#854d0e",
  ];

  const submit = async () => {
    if (!name.trim()) return alert("Введите название бренда");
    if (!image) return alert("Изображение обязательно");

    try {
      setLoading(true);
      setError(null);

      const payload: CreateBrandInterface = {
        name: name.trim(),
        description: description.trim(),
        slogan: slogan.trim(),
        color,
        descriptionCategoryIds,
      };

      await BrandApi.create(payload, image);
      await onCreated();

      setName("");
      setDescription("");
      setSlogan("");
      setColor("#000000");
      setImage(null);
      setDescriptionCategoryIds([]);
      setSearch("");
      setSuccessMessage("✔ Бренд создан!");
    } catch (err: unknown) {
      let message = "Ошибка создания";
      if (typeof err === "object" && err !== null) {
        const maybeAxios = err as {
          response?: { data?: { message?: string | string[]; error?: string } };
          message?: string;
        };
        const msg =
          maybeAxios.response?.data?.message ||
          maybeAxios.response?.data?.error ||
          maybeAxios.message;
        if (Array.isArray(msg)) message = msg.join(", ");
        else if (typeof msg === "string") message = msg;
      }
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const toggleCategory = (id: number) => {
    setDescriptionCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const filteredCategories = useMemo(
    () =>
      descCategories.filter((d) =>
        d.name.toLowerCase().includes(search.toLowerCase()),
      ),
    [descCategories, search],
  );

  return (
    <div className="space-y-3 border p-3 rounded relative">
      <h3 className="font-medium">Создать Бренд</h3>

      <input
        className="input w-full"
        placeholder="Название"
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={loading}
      />
      <input
        className="input w-full"
        placeholder="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        disabled={loading}
      />
      <input
        className="input w-full"
        placeholder="Слоган"
        value={slogan}
        onChange={(e) => setSlogan(e.target.value)}
        disabled={loading}
      />
 
      <div className="space-y-3">
        <label className="text-sm font-medium">Цвет</label>

        <div className="flex gap-2 items-center">
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-12 h-10 p-1 rounded border cursor-pointer"
            disabled={loading}
          />

          <input
            className="input w-full"
            placeholder="#000000 или rgb(0,0,0)"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            disabled={loading}
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {presetColors.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={`w-8 h-8 rounded-full border-2 transition ${
                color === c ? "border-black scale-110" : "border-gray-300"
              }`}
              style={{ backgroundColor: c }}
              disabled={loading}
            />
          ))}
        </div>
      </div> 
      <div className="mb-4 border p-2 rounded">
        <label className="font-medium">Типы категории *</label>
        <div className="flex flex-wrap gap-2 my-2">
          {descriptionCategoryIds.map((id) => {
            const d = descCategories.find((x) => x.id === id);
            if (!d) return null;
            return (
              <span key={id} className="badge flex items-center gap-1">
                {d.name}
                <button
                  type="button"
                  onClick={() => toggleCategory(id)}
                  className="text-red-500 font-bold"
                  disabled={loading}
                >
                  ×
                </button>
              </span>
            );
          })}
        </div>

        <input
          type="text"
          placeholder="Поиск категорий..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input mb-1 w-full"
          disabled={loading}
        />
        <div className="flex flex-col max-h-40 overflow-y-auto border rounded p-1 gap-1">
          {filteredCategories.map((d) => (
            <label key={d.id} className="flex items-center gap-1">
              <input
                type="checkbox"
                checked={descriptionCategoryIds.includes(d.id)}
                onChange={() => toggleCategory(d.id)}
                disabled={loading}
              />
              {d.name}
            </label>
          ))}
          {filteredCategories.length === 0 && (
            <span className="text-sm text-gray-500">Ничего не найдено</span>
          )}
        </div>
      </div>
 
      <div className="space-y-2">
        <div className="text-sm mb-1">Картинка </div>
        <label className="block cursor-pointer">
          <div className="flex items-center justify-between gap-4 p-4 border-2 border-dashed rounded-lg hover:border-indigo-400 hover:bg-indigo-50 transition">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                ⬆
              </div>
              <div>
                <div className="text-sm font-medium">Загрузить изображение</div>
                <div className="text-xs text-gray-500">PNG, JPG или WEBP</div>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              {image ? image.name : "Файл не выбран"}
            </div>
          </div>
          <input
            type="file"
            className="hidden"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
            disabled={loading}
            accept="image/png, image/jpeg, image/webp"
          />
        </label>

        <div>
          <img
            src={previewUrl ?? placeholderImage}
            alt="preview"
            className="w-28 h-28 object-cover rounded-lg border"
            onError={(e) => {
              const img = e.currentTarget as HTMLImageElement;
              img.src = placeholderImage;
            }}
          />
        </div>
      </div>

      {error && <div className="text-sm text-red-600">{error}</div>}

      <Button onClick={submit} disabled={loading} className="w-full">
        {loading ? "Создаём..." : "Создать бренд"}
      </Button>

      {successMessage && (
        <div className="absolute top-0 right-0 mt-2 mr-2 px-3 py-1 bg-green-500 text-white rounded-full text-sm shadow-md transition-opacity">
          {successMessage}
        </div>
      )}
    </div>
  );
}
