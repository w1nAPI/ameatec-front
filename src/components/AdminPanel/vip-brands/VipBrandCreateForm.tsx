"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "../UI/Button";
import { CreateVipBrand } from "@/app/api/vipBrand/interface/create-vip-brand.interface";
import { VipBrandApi } from "@/app/api/vipBrand/VipBrandApi";
import { ApiErrorShape } from '../interface/api-error-share.interface';
import { VipBrandCreateFormProps } from './interface/vip-brand-create-form-props.interface';

  

function getErrorMessage(error: unknown, fallback: string): string {
  const e = error as ApiErrorShape;
  const msg =
    e?.response?.data?.message ?? e?.response?.data?.error ?? e?.message;
  if (Array.isArray(msg)) return msg.join(", ");
  if (typeof msg === "string" && msg.trim()) return msg;
  return fallback;
}

export function VipBrandCreateForm({ onCreated }: VipBrandCreateFormProps) {
  const [title, setTitle] = useState<string>("");
  const [image, setImage] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const previewUrl = useMemo(() => {
    if (!image) return "";
    return URL.createObjectURL(image);
  }, [image]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const submit = async (): Promise<void> => {
    if (!title.trim()) return setError("Введите название");
    if (!image) return setError("Изображение обязательно");

    try {
      setError(null);
 
      await VipBrandApi.create({ title: title.trim() }, image);

      await onCreated();

      setTitle("");
      setImage(null);
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Ошибка создания"));
    }
  };

  return (
    <div className="space-y-3 border p-3 rounded">
      <h3 className="font-medium">Создать VIP бренд</h3>

      <input
        className="input"
        placeholder="Название"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="file"
        className="input"
        onChange={(e) => setImage(e.target.files?.[0] ?? null)}
      />

      {previewUrl && (
        <img
          src={previewUrl}
          alt="preview"
          className="w-28 h-28 object-cover rounded-lg border"
        />
      )}

      {error && <div className="text-sm text-red-600">{error}</div>}

      <Button onClick={submit}>Создать VIP бренд</Button>
    </div>
  );
}
