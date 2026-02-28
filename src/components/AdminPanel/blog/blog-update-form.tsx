"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "../UI/Button";

import { imageEndpoints } from "@/app/api/config";
import { ResponseBlog } from "@/app/api/blog/interface/response-blog.interface";

import { UpdateBlog } from "@/app/api/blog/interface/update-blog.interface";
import { BlogApi } from "@/app/api/blog/BlogApi";
import { BlogUpdateFormProps } from "./type/blog-update-form-props.type";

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
  return "Ошибка обновления";
}

const PLACEHOLDER = "/placeholder.png";

export function BlogUpdateForm({
  blog,
  onUpdated,
  onDeleted,
}: BlogUpdateFormProps) {
  const [fullBlog, setFullBlog] = useState<ResponseBlog | null>(null);

  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [image, setImage] = useState<File | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!blog?.id) return;

    const load = async () => {
      try {
        setError(null);
        const data = await BlogApi.getById(blog.id);
        setFullBlog(data);
        setTitle(data.title);
        setText(data.text);
        setImage(null);
      } catch (e: unknown) {
        setError(parseError(e));
      }
    };

    void load();
  }, [blog]);

  const preview = useMemo(
    () => (image ? URL.createObjectURL(image) : null),
    [image],
  );

  const currentImage =
    preview ||
    (fullBlog?.image ? imageEndpoints.blog(fullBlog.image) : PLACEHOLDER);

  const submit = async () => {
    if (!fullBlog) return;

    try {
      setLoading(true);
      setError(null);

      const payload: UpdateBlog = {};
      if (title !== fullBlog.title) payload.title = title;
      if (text !== fullBlog.text) payload.text = text;

      if (Object.keys(payload).length === 0 && !image) {
        setError("Нет изменений для сохранения");
        return;
      }

      await BlogApi.update(fullBlog.id, payload, image ?? undefined);
      await onUpdated();
    } catch (e: unknown) {
      setError(parseError(e));
    } finally {
      setLoading(false);
    }
  };

  const remove = async () => {
    if (!fullBlog) return;
    if (!confirm("Удалить блог?")) return;

    try {
      setLoading(true);
      setError(null);
      await BlogApi.delete(fullBlog.id);
      await onUpdated();
      onDeleted?.();
    } catch (e: unknown) {
      setError(parseError(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3 border p-3 rounded">
      <h3 className="font-medium">Редактировать блог</h3>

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

        <img
          src={currentImage}
          alt="blog"
          className="w-28 h-28 object-cover rounded-lg border"
        />

        <label className="block cursor-pointer">
          <div className="flex items-center justify-between gap-4 p-4 border-2 border-dashed rounded-lg hover:border-indigo-400 hover:bg-indigo-50 transition">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                ⬆
              </div>
              <div>
                <div className="text-sm font-medium">
                  Загрузить новое изображение
                </div>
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
      </div>

      {error && <div className="text-sm text-red-600">{error}</div>}

      <div className="flex gap-2">
        <Button onClick={submit} disabled={loading}>
          {loading ? "Сохранение..." : "Сохранить"}
        </Button>
        <Button variant="danger" onClick={remove} disabled={loading}>
          Удалить блог
        </Button>
      </div>
    </div>
  );
}
