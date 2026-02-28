"use client";

import { useEffect, useState } from "react";
import { Button } from "../UI/Button";
import { ProductApi } from "@/app/api/product/productApi";

type OptionItem = { id: number; name: string };

export function ProductCreateForm({ onCreated }: { onCreated: () => void }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [hasStock, setHasStock] = useState(true);

  const [brandId, setBrandId] = useState<number | null>(null);
  const [descriptionCategoryId, setDescriptionCategoryId] = useState<
    number | null
  >(null);
  const [typeId, setTypeId] = useState<number | null>(null);

  const [brands, setBrands] = useState<OptionItem[]>([]);
  const [descriptionCategories, setDescriptionCategories] = useState<
    OptionItem[]
  >([]);
  const [types, setTypes] = useState<OptionItem[]>([]);

  const [primaryImage, setPrimaryImage] = useState<File[]>([]);
  const [primaryPreviews, setPrimaryPreviews] = useState<string[]>([]);
  const [images, setImages] = useState<File[]>([]);
  const [imagesPreviews, setImagesPreviews] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const loadOptions = async () => {
    try {
      const data = await ProductApi.getFilteredOptions({
        brandIds: brandId ? [brandId] : [],
        descriptionCategoryIds: descriptionCategoryId
          ? [descriptionCategoryId]
          : [],
        typeIds: typeId ? [typeId] : [],
      });
      setBrands((prev) => {
        const all = data.brands ?? [];
        if (brandId && !all.find((b) => b.id === brandId)) {
          const existing = prev.find((b) => b.id === brandId);
          if (existing) all.push(existing);
        }
        return all;
      });
      setDescriptionCategories((prev) => {
        const all = data.descriptionCategories ?? [];
        if (
          descriptionCategoryId &&
          !all.find((c) => c.id === descriptionCategoryId)
        ) {
          const existing = prev.find((c) => c.id === descriptionCategoryId);
          if (existing) all.push(existing);
        }
        return all;
      }); 
      setTypes((prev) => {
        const all = data.types ?? [];
        if (typeId && !all.find((t) => t.id === typeId)) {
          const existing = prev.find((t) => t.id === typeId);
          if (existing) all.push(existing);
        }
        return all;
      });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    void loadOptions();
  }, [brandId, descriptionCategoryId, typeId]); 
  useEffect(() => {
    primaryPreviews.forEach(URL.revokeObjectURL);
    const urls = primaryImage.map((f) => URL.createObjectURL(f));
    setPrimaryPreviews(urls);
    return () => urls.forEach(URL.revokeObjectURL);
  }, [primaryImage]);

  useEffect(() => {
    imagesPreviews.forEach(URL.revokeObjectURL);
    const urls = images.map((f) => URL.createObjectURL(f));
    setImagesPreviews(urls);
    return () => urls.forEach(URL.revokeObjectURL);
  }, [images]);

  const handlePrimaryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPrimaryImage(Array.from(e.target.files ?? []));
  };
  const handleImagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImages(Array.from(e.target.files ?? []));
  };
  const removePrimaryImage = (i: number) =>
    setPrimaryImage((p) => p.filter((_, idx) => idx !== i));
  const removeImage = (i: number) =>
    setImages((p) => p.filter((_, idx) => idx !== i)); 
  const validate = () => {
    if (!name.trim()) return "Введите название";
    if (!price) return "Введите цену";
    if (!brandId) return "Выберите бренд";
    if (!descriptionCategoryId) return "Выберите категорию";
    if (!typeId) return "Выберите тип";
    if (!primaryImage.length)
      return "Загрузите хотя бы одно основное изображение";
    return null;
  }; 
  const submit = async () => {
    const err = validate();
    if (err) return alert(err);

    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("name", name);
      fd.append("description", description || "");
      fd.append("price", String(price));
      fd.append("hasStock", String(hasStock));
      if (brandId) fd.append("brandId", String(brandId));
      if (descriptionCategoryId)
        fd.append("descriptionCategoryId", String(descriptionCategoryId));
      if (typeId) fd.append("typeId", String(typeId));

      primaryImage.forEach((f) => fd.append("primaryImage", f));
      images.forEach((f) => fd.append("images", f));

      await ProductApi.create(fd);
      onCreated(); 
      setName("");
      setDescription("");
      setPrice("");
      setHasStock(true);
      setBrandId(null);
      setDescriptionCategoryId(null);
      setTypeId(null);
      setPrimaryImage([]);
      setImages([]);
    } catch (err) {
      console.error(err);
      alert("Ошибка при создании продукта");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 border p-4 rounded">
      <h3 className="font-medium">Создать продукт</h3>

      <input
        className="input"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Название"
      />
      <textarea
        className="input"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Описание"
      />
      <input
        className="input"
        type="number"
        value={price}
        onChange={(e) => setPrice(Number(e.target.value))}
        placeholder="Цена"
      />

      <label className="flex gap-2 items-center text-sm">
        <input
          type="checkbox"
          checked={hasStock}
          onChange={(e) => setHasStock(e.target.checked)}
        />
        Есть в наличии
      </label> 
      <div className="flex flex-col gap-2">
        <select
          className="input"
          value={brandId ?? ""}
          onChange={(e) =>
            setBrandId(e.target.value ? Number(e.target.value) : null)
          }
        >
          <option value="">Выберите бренд</option>
          {brands.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>

        <select
          className="input"
          value={descriptionCategoryId ?? ""}
          onChange={(e) =>
            setDescriptionCategoryId(
              e.target.value ? Number(e.target.value) : null,
            )
          }
        >
          <option value="">Выберите категорию</option>
          {descriptionCategories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          className="input"
          value={typeId ?? ""}
          onChange={(e) =>
            setTypeId(e.target.value ? Number(e.target.value) : null)
          }
        >
          <option value="">Выберите тип</option>
          {types.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
      </div> 
      <div>
        <div className="text-sm mb-1">Основные изображения </div>
        <label className="cursor-pointer">
          <div className="p-4 border-2 border-dashed rounded-lg flex items-center justify-center gap-2 hover:border-indigo-400 hover:bg-indigo-50 transition">
            <span className="text-indigo-600 font-bold">⬆</span>
            <span className="text-sm text-gray-600">Загрузить файлы</span>
          </div>
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handlePrimaryChange}
          />
        </label>
        <div className="flex gap-2 flex-wrap mt-2">
          {primaryPreviews.map((src, i) => (
            <div key={i} className="relative w-24 h-24">
              <img
                src={src}
                className="w-24 h-24 object-cover rounded border"
                alt={`primary-${i}`}
              />
              <button
                type="button"
                onClick={() => removePrimaryImage(i)}
                className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div> 
      <div>
        <div className="text-sm mb-1">Галерея</div>
        <label className="cursor-pointer">
          <div className="p-4 border-2 border-dashed rounded-lg flex items-center justify-center gap-2 hover:border-indigo-400 hover:bg-indigo-50 transition">
            <span className="text-indigo-600 font-bold">⬆</span>
            <span className="text-sm text-gray-600">Загрузить файлы</span>
          </div>
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleImagesChange}
          />
        </label>
        <div className="flex gap-2 flex-wrap mt-2">
          {imagesPreviews.map((src, i) => (
            <div key={i} className="relative w-20 h-20">
              <img
                src={src}
                className="w-20 h-20 object-cover rounded border"
                alt={`img-${i}`}
              />
              <button
                type="button"
                onClick={() => removeImage(i)}
                className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      <Button onClick={submit} disabled={loading}>
        {loading ? "Создаём..." : "Создать продукт"}
      </Button>
    </div>
  );
}
