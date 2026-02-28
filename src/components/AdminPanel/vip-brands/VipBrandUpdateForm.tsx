"use client";

import { useEffect, useMemo, useState } from "react";
import { imageEndpoints } from "@/app/api/config";
import { Button } from "../UI/Button";
import { VipBrandUpdateFormProps } from "./interface/vip-brand-update-form-props.interface";
import { ResponseVipBrand } from "@/app/api/vipBrand/interface/response-vip-brand.interface";
import { VipBrandApi } from "@/app/api/vipBrand/VipBrandApi";
import { UpdateVipBrand } from "@/app/api/vipBrand/interface/update-vip-brand.interface";
import { ApiErrorShape } from '../interface/api-error-share.interface';

const PLACEHOLDER = "/placeholder.png";

function getErrorMessage(error: unknown, fallback: string): string {
  const e = error as ApiErrorShape;
  const msg =
    e?.response?.data?.message ?? e?.response?.data?.error ?? e?.message;
  if (Array.isArray(msg)) return msg.join(", ");
  if (typeof msg === "string" && msg.trim()) return msg;
  return fallback;
}

export function VipBrandUpdateForm({
  brand,
  onUpdated,
  onDeleted,
}: VipBrandUpdateFormProps) {
  const [fullBrand, setFullBrand] = useState<ResponseVipBrand | null>(null);
  const [title, setTitle] = useState<string>("");
  const [image, setImage] = useState<File | null>(null);
  const [currentImageUrl, setCurrentImageUrl] = useState<string>(PLACEHOLDER);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFull = async (): Promise<void> => {
      try {
        setError(null);
        const data = await VipBrandApi.getById(brand.id);
        setFullBrand(data);
        setTitle(data.title);
        setCurrentImageUrl(
          data.image ? imageEndpoints.vipBrand(data.image) : PLACEHOLDER,
        );
      } catch (err: unknown) {
        setError(getErrorMessage(err, "Ошибка загрузки"));
      }
    };

    fetchFull();
  }, [brand.id]);

  const previewUrl = useMemo(() => {
    if (!image) return currentImageUrl;
    return URL.createObjectURL(image);
  }, [image, currentImageUrl]);

  useEffect(() => {
    return () => {
      if (image) URL.revokeObjectURL(previewUrl);
    };
  }, [image, previewUrl]);

  const submit = async (): Promise<void> => {
    if (!fullBrand) return;

    try {
      setError(null);

      const payload: UpdateVipBrand = {};
      if (title !== fullBrand.title) payload.title = title;

      if (Object.keys(payload).length === 0 && !image) {
        setError("Нет изменений для сохранения");
        return;
      }

      await VipBrandApi.update(fullBrand.id, payload, image ?? undefined);
      await onUpdated();
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Ошибка обновления"));
    }
  };

  const remove = async (): Promise<void> => {
    if (!fullBrand) return;
    if (!confirm("Удалить VIP бренд?")) return;

    try {
      setError(null);
      await VipBrandApi.delete(fullBrand.id);
      await onUpdated();
      onDeleted?.();
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Ошибка удаления"));
    }
  };

  return (
    <div className="space-y-3 border p-3 rounded">
      <h3 className="font-medium">Редактировать VIP бренд</h3>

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

      <img
        src={previewUrl}
        alt="preview"
        className="w-28 h-28 object-cover rounded-lg border"
      />

      {error && <div className="text-sm text-red-600">{error}</div>}

      <div className="flex gap-2">
        <Button onClick={submit}>Сохранить</Button>
        <Button variant="danger" onClick={remove}>
          Удалить VIP бренд
        </Button>
      </div>
    </div>
  );
}
