"use client";

import { useState, useEffect } from "react";
import { ResponseContentBlock } from "@/app/api/content-block/interface/response-content-block.interface";
import { ContentBlockLayout } from "@/app/api/content-block/interface/content-block-layout.interface";
import { ContentBlockApi } from "@/app/api/content-block/ContentBlockApi";
import { FilteredDescriptionCategory } from "@/app/api/category/interface/filtered-description-category.interface";
import { Button } from "../../UI/Button";
import { CategoryApi } from "@/app/api/category/categoryApi";
import { imageEndpoints } from "@/app/api/config";
import { ResponseCategory } from "@/app/api/category/interface/response-category.interface";

interface Props {
  block: ResponseContentBlock;
  onUpdated?: () => void;
  onDeleted?: () => void;
}

export function ContentBlockUpdateForm({ block, onUpdated, onDeleted }: Props) {
  const [title, setTitle] = useState(block.title);
  const [text, setText] = useState(block.text);
  const [layout, setLayout] = useState<ContentBlockLayout>(
    block.layout as ContentBlockLayout,
  );
  const [categoryId, setCategoryId] = useState<number | null>(block.categoryId);
  const [image, setImage] = useState<File | null>(null);
  const [currentImage, setCurrentImage] = useState(block.image);
  const [error, setError] = useState<string | null>(null);
  const [categories, setCategories] = useState<ResponseCategory[]>([]);

  useEffect(() => {
    CategoryApi.getAll().then((data) => {
      const contentCategories = data.filter((c) => c.type === "CONTENT");
      setCategories(contentCategories);
    });
  }, []);

  const submit = async () => {
    try {
      setError(null);
      await ContentBlockApi.update(
        block.id,
        { title, text, layout, categoryId: categoryId ?? undefined },
        image || undefined,
      );
      if (image) setCurrentImage(URL.createObjectURL(image));
      onUpdated?.();
    } catch (e) {
      setError("Ошибка обновления блока");
    }
  };

  const remove = async () => {
    if (!confirm("Удалить блок?")) return;
    try {
      setError(null);
      await ContentBlockApi.delete(block.id);
      onUpdated?.();
      onDeleted?.();
    } catch (e) {
      setError("Ошибка удаления блока");
    }
  };

  return (
    <div className="space-y-3 border p-3 rounded">
      <h3 className="font-medium">Редактировать блок</h3>

      <input
        className="input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="input"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <select
        className="input"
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
        className="input"
        value={categoryId ?? ""}
        onChange={(e) => setCategoryId(Number(e.target.value))}
      >
        <option value="">Выберите категорию (CONTENT)</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      <input
        type="file"
        onChange={(e) => setImage(e.target.files?.[0] || null)}
      />
      {currentImage && (
        <img
          src={imageEndpoints.contentBlock(currentImage)}
          alt={title}
          className="w-32 h-32 object-cover rounded"
        />
      )}

      {error && <div className="text-sm text-red-600">{error}</div>}

      <div className="flex gap-2">
        <Button onClick={submit}>Сохранить</Button>
        <Button variant="danger" onClick={remove}>
          Удалить блок
        </Button>
      </div>
    </div>
  );
}
