"use client";

import { useState, useEffect } from "react";
import { ContentBlockApi } from "@/app/api/content-block/ContentBlockApi";
import { ContentBlockLayout } from "@/app/api/content-block/interface/content-block-layout.interface";
import { FilteredContentCategory } from "@/app/api/category/interface/filtered-description-category.interface";
import { Button } from "../../UI/Button";
import { CategoryApi } from "@/app/api/category/categoryApi";
import { ResponseCategory } from "@/app/api/category/interface/response-category.interface";

interface Props {
  onCreated?: () => void;
}

const placeholderImage = "/placeholder.png";

export function ContentBlockCreateForm({ onCreated }: Props) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [layout, setLayout] = useState<ContentBlockLayout>(
    "HEADER_TOP_TEXT_BOTTOM",
  );
  const [categoryId, setCategoryId] = useState<number | undefined>(undefined);
  const [image, setImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [categories, setCategories] = useState<ResponseCategory[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    CategoryApi.getAll().then((data) => {
      setCategories(data.filter((c) => c.type === "CONTENT"));
    });
  }, []);

  useEffect(() => {
    if (image) {
      const url = URL.createObjectURL(image);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    } else {
      setPreviewUrl(null);
    }
  }, [image]);

  const submit = async () => {
    if (!title || !text || !image) {
      setError("Заполните все обязательные поля и загрузите изображение");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await ContentBlockApi.create({ title, text, layout, categoryId }, image);
      setTitle("");
      setText("");
      setLayout("HEADER_TOP_TEXT_BOTTOM");
      setImage(null);
      setCategoryId(undefined);
      onCreated?.();
    } catch (e) {
      setError("Ошибка создания блока");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 border p-4 rounded max-w-lg mx-auto w-full">
      <h3 className="font-medium text-lg text-center sm:text-left">
        Создать контент блок
      </h3>

      <input
        className="input w-full"
        placeholder="Заголовок"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="input w-full resize-none min-h-[80px] sm:min-h-[100px]"
        placeholder="Текст"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <select
        className="input w-full"
        value={layout}
        onChange={(e) => setLayout(e.target.value as ContentBlockLayout)}
      >
        <option value="HEADER_TOP_TEXT_BOTTOM">Header Top, Text Bottom</option>
        <option value="HEADER_TOP_TEXT_LEFT_IMAGE_RIGHT">
          Header Top, Text Left, Image Right
        </option>
        <option value="HEADER_LEFT_TEXT_IMAGE_RIGHT">
          Header Left, Text Image Right
        </option>
      </select>

      <select
        className="input w-full"
        value={categoryId || ""}
        onChange={(e) => setCategoryId(Number(e.target.value))}
      >
        <option value="">Выберите категорию (CONTENT)</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      <div className="space-y-2">
        <div className="text-sm font-medium">Картинка</div>
        <label className="block cursor-pointer">
          <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-4 p-4 border-2 border-dashed rounded-lg hover:border-indigo-400 hover:bg-indigo-50 transition">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xl">
                ⬆
              </div>
              <div className="text-center sm:text-left flex-1">
                <div className="text-sm font-medium">Загрузить изображение</div>
                <div className="text-xs text-gray-500 truncate">
                  PNG, JPG или WEBP
                </div>
              </div>
            </div>
            <div className="text-xs text-gray-500 mt-2 sm:mt-0 sm:ml-4 truncate w-full sm:w-auto">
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

        {previewUrl && (
          <div className="flex justify-center sm:justify-start">
            <img
              src={previewUrl}
              alt="preview"
              className="w-32 h-32 sm:w-40 sm:h-40 object-cover rounded-lg border"
              onError={(e) => {
                const img = e.currentTarget as HTMLImageElement;
                img.src = placeholderImage;
              }}
            />
          </div>
        )}
      </div>

      {error && (
        <div className="text-sm text-red-600 text-center sm:text-left">
          {error}
        </div>
      )}

      <Button onClick={submit} disabled={loading} className="w-full sm:w-auto">
        Создать блок
      </Button>
    </div>
  );
}
