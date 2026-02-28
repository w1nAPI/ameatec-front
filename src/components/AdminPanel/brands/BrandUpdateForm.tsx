"use client";

import { useEffect, useRef, useState } from "react";
import { BrandApi } from "@/app/api/brand/brandApi";
import { Button } from "../UI/Button";
import { DescriptionCategoryApi } from "@/app/api/description-category/DescriptionCategoryApi";
import { imageEndpoints } from "@/app/api/config";
import { ResponseBrand } from "@/app/api/brand/interface/response-brand.interface";
import { UpdateBrandInterface } from "@/app/api/brand/interface/update-brand.interface";
import { BrandUpdateFormProps } from "./interface/brand-update-form-props.interface";
import { DescriptionCategory } from "./interface/description-category.interface";

const PLACEHOLDER = "/placeholder.png";

const PRESET_COLORS = [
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

export function BrandUpdateForm({
  brand,
  onUpdated,
  onDeleted,
}: BrandUpdateFormProps) {
  const [fullBrand, setFullBrand] = useState<ResponseBrand | null>(null);

  const [name, setName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [slogan, setSlogan] = useState<string>("");
  const [color, setColor] = useState<string>("#000000");

  const [image, setImage] = useState<File | null>(null);
  const [currentImageUrl, setCurrentImageUrl] = useState<string>(PLACEHOLDER);

  const [descriptionCategoryIds, setDescriptionCategoryIds] = useState<
    number[]
  >([]);

  const [descCategories, setDescCategories] = useState<DescriptionCategory[]>(
    [],
  );

  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>("");

  const objectUrlRef = useRef<string | null>(null);

  useEffect(() => {
    DescriptionCategoryApi.getAll().then((data: DescriptionCategory[]) => {
      setDescCategories(data || []);
    });
  }, []);

  useEffect(() => {
    if (!brand?.id) return;

    const fetchFullBrand = async () => {
      try {
        const data: ResponseBrand = await BrandApi.getById(brand.id);

        setFullBrand(data);
        setName(data.name ?? "");
        setDescription(data.description ?? "");
        setSlogan(data.slogan ?? "");
        setColor(data.color ?? "#000000");
        setDescriptionCategoryIds(
          data.descriptionCategories?.map((c) => c.id) ?? [],
        );
        setCurrentImageUrl(
          data.image ? imageEndpoints.brand(data.image) : PLACEHOLDER,
        );
      } catch (err) {
        console.error("Ошибка загрузки бренда", err);
        setError("Не удалось загрузить данные бренда");
      }
    };

    fetchFullBrand();

    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
    };
  }, [brand?.id]);

  const filteredCategories = descCategories.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()),
  );

  const toggleCategory = (id: number) => {
    setDescriptionCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const onFileChange = (file: File | null) => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }

    if (!file) {
      setImage(null);
      return;
    }

    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;
    setImage(file);
    setCurrentImageUrl(url);
  };

  const submit = async () => {
    if (!fullBrand) return;

    try {
      setError(null);

      const currentName = fullBrand.name ?? "";
      const currentDescription = fullBrand.description ?? "";
      const currentSlogan = fullBrand.slogan ?? "";
      const currentColor = fullBrand.color ?? "#000000";

      const nextName = name.trim();
      const nextDescription = description.trim();
      const nextSlogan = slogan.trim();
      const nextColor = color.trim();

      const payload: UpdateBrandInterface = {};

      if (nextName !== currentName) payload.name = nextName;
      if (nextDescription !== currentDescription)
        payload.description = nextDescription;
      if (nextSlogan !== currentSlogan) payload.slogan = nextSlogan;
      if (nextColor !== currentColor) payload.color = nextColor;

      const originalCategoryIds =
        fullBrand.descriptionCategories?.map((c) => c.id) ?? [];

      const nextSorted = [...descriptionCategoryIds].sort((a, b) => a - b);
      const prevSorted = [...originalCategoryIds].sort((a, b) => a - b);

      if (JSON.stringify(nextSorted) !== JSON.stringify(prevSorted)) {
        payload.descriptionCategoryIds = descriptionCategoryIds;
      }

      const hasPayloadChanges = Object.keys(payload).length > 0;

      if (!hasPayloadChanges && !image) {
        setError("Нет изменений для сохранения");
        return;
      }

      if (hasPayloadChanges) {
        await BrandApi.update(fullBrand.id, payload);
      }

      if (image) {
        await BrandApi.update(fullBrand.id, {}, image);
      }

      const fresh = await BrandApi.getById(fullBrand.id);

      setFullBrand(fresh);
      setName(fresh.name ?? "");
      setDescription(fresh.description ?? "");
      setSlogan(fresh.slogan ?? "");
      setColor(fresh.color ?? "#000000");
      setDescriptionCategoryIds(
        fresh.descriptionCategories?.map((c) => c.id) ?? [],
      );
      setCurrentImageUrl(
        fresh.image ? imageEndpoints.brand(fresh.image) : PLACEHOLDER,
      );

      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
      setImage(null);

      await onUpdated();
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("Ошибка обновления");
    }
  };

  const remove = async () => {
    if (!fullBrand) return;
    if (!confirm("Удалить бренд?")) return;

    try {
      setError(null);
      await BrandApi.delete(fullBrand.id);
      await onUpdated();
      onDeleted?.();
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("Ошибка удаления");
    }
  };

  return (
    <div className="space-y-3 border p-3 rounded">
      <h3 className="font-medium">Редактировать бренд</h3>

      <input
        className="input"
        placeholder="Название"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="input"
        placeholder="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        className="input"
        placeholder="Слоган"
        value={slogan}
        onChange={(e) => setSlogan(e.target.value)}
      />

      <div className="space-y-3">
        <label className="text-sm font-medium">Цвет бренда</label>

        <div className="flex gap-2 items-center">
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-12 h-10 p-1 rounded border cursor-pointer"
          />

          <input
            className="input"
            placeholder="#000000 или rgb(0,0,0)"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {PRESET_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={`w-8 h-8 rounded-full border-2 transition ${
                color === c ? "border-black scale-110" : "border-gray-300"
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>

      <div className="mb-4 border p-2 rounded">
        <label className="font-medium">Описание категории</label>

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
          className="input mb-1"
        />

        <div className="flex flex-col max-h-40 overflow-y-auto border rounded p-1 gap-1">
          {filteredCategories.map((d) => (
            <label key={d.id} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={descriptionCategoryIds.includes(d.id)}
                onChange={() => toggleCategory(d.id)}
              />
              <span>{d.name}</span>
            </label>
          ))}
          {filteredCategories.length === 0 && (
            <span className="text-sm text-gray-500">Ничего не найдено</span>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-sm mb-1">Картинка</div>

        <div className="flex items-center gap-3">
          <img
            src={currentImageUrl}
            alt="preview"
            className="w-28 h-28 object-cover rounded-lg border"
            onError={(e) => {
              const img = e.currentTarget as HTMLImageElement;
              if (img.src !== PLACEHOLDER) img.src = PLACEHOLDER;
            }}
          />

          <div className="flex flex-col gap-2">
            <label className="block cursor-pointer">
              <div className="px-3 py-2 border rounded hover:bg-indigo-50 transition text-sm">
                Загрузить новое изображение
              </div>
              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
              />
            </label>

            <button
              type="button"
              className="text-sm underline"
              onClick={() => {
                if (objectUrlRef.current) {
                  URL.revokeObjectURL(objectUrlRef.current);
                  objectUrlRef.current = null;
                }
                setImage(null);
                if (fullBrand?.image)
                  setCurrentImageUrl(imageEndpoints.brand(fullBrand.image));
                else setCurrentImageUrl(PLACEHOLDER);
              }}
            >
              Отменить выбранный файл
            </button>
          </div>
        </div>
      </div>

      {error && <div className="text-sm text-red-600">{error}</div>}

      <div className="flex gap-2">
        <Button onClick={submit}>Сохранить</Button>
        <Button variant="danger" onClick={remove}>
          Удалить бренд
        </Button>
      </div>
    </div>
  );
}
