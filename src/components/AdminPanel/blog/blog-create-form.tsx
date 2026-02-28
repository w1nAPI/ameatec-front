 "use client";

import { useMemo, useState } from "react";
import { Button } from "../UI/Button"; 
import { CreateBlog } from "@/app/api/blog/interface/create-blog.interface";
import { BlogApi } from '@/app/api/blog/BlogApi';
import { BlogCreateFormProps } from './type/blog-create-form-props.type';

 
function parseError(error: unknown): string {
  if (typeof error === "object" && error !== null) {
    const e = error as {
      response?: { data?: { message?: string | string[]; error?: string } };
      message?: string;
    };
    const msg =
      e.response?.data?.message || e.response?.data?.error || e.message;
    if (Array.isArray(msg)) return msg.join(", ");
    if (typeof msg === "string") return msg;
  }
  return "Ошибка создания";
}

export function BlogCreateForm({ onCreated }: BlogCreateFormProps) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const preview = useMemo(
    () => (image ? URL.createObjectURL(image) : null),
    [image],
  );

  const submit = async () => {
    if (!title.trim()) return alert("Введите заголовок");
    if (!text.trim()) return alert("Введите текст");
    if (!image) return alert("Изображение обязательно");

    try {
      setLoading(true);
      setError(null);

      const payload: CreateBlog = { title: title.trim(), text: text.trim() };
      await BlogApi.create(payload, image);
      await onCreated();

      setTitle("");
      setText("");
      setImage(null);
    } catch (e: unknown) {
      setError(parseError(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3 border p-3 rounded">
      <h3 className="font-medium">Создать блог</h3>

      <input
        className="input"
        placeholder="Заголовок"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="input min-h-32"
        placeholder="Текст"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="space-y-2">
        <div className="text-sm mb-1">Картинка</div>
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
            accept="image/*"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
          />
        </label>

        {preview && (
          <img
            src={preview}
            alt="preview"
            className="w-28 h-28 object-cover rounded-lg border"
          />
        )}
      </div>

      {error && <div className="text-sm text-red-600">{error}</div>}

      <Button onClick={submit} disabled={loading}>
        {loading ? "Создание..." : "Создать блог"}
      </Button>
    </div>
  );
}
