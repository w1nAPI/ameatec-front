"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "../UI/Button";
import { imageEndpoints } from "@/app/api/config"; 
import { UpdateCertificate } from "@/app/api/certificate/interface/update-certificate.interface";
import { ResponseCertificate } from "@/app/api/certificate/interface/response-certificate.interface"; 
import { CertificateUpdateFormProps } from './type/certificate-update-form-props.type';
import { CertificateApi } from '@/app/api/certificate/certificateApi';
const PLACEHOLDER = "/placeholder.png";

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

export function CertificateUpdateForm({
  certificate,
  onUpdated,
  onDeleted,
}: CertificateUpdateFormProps) {
  const [fullCertificate, setFullCertificate] =
    useState<ResponseCertificate | null>(null);

  const [title, setTitle] = useState("");
  const [image, setImage] = useState<File | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!certificate?.id) return;

    const load = async () => {
      try {
        setError(null);
        const data = await CertificateApi.getById(certificate.id);
        setFullCertificate(data);
        setTitle(data.title);
        setImage(null);
      } catch (e: unknown) {
        setError(parseError(e));
      }
    };

    void load();
  }, [certificate]);

  const preview = useMemo(
    () => (image ? URL.createObjectURL(image) : null),
    [image],
  );

  const currentImage =
    preview ||
    (fullCertificate?.image
      ? imageEndpoints.certificate(fullCertificate.image)
      : PLACEHOLDER);

  const submit = async () => {
    if (!fullCertificate) return;

    try {
      setLoading(true);
      setError(null);

      const payload: UpdateCertificate = {};
      if (title !== fullCertificate.title) payload.title = title;

      if (Object.keys(payload).length === 0 && !image) {
        setError("Нет изменений для сохранения");
        return;
      }

      await CertificateApi.update(
        fullCertificate.id,
        payload,
        image ?? undefined,
      );
      await onUpdated();
    } catch (e: unknown) {
      setError(parseError(e));
    } finally {
      setLoading(false);
    }
  };

  const remove = async () => {
    if (!fullCertificate) return;
    if (!confirm("Удалить сертификат?")) return;

    try {
      setLoading(true);
      setError(null);
      await CertificateApi.delete(fullCertificate.id);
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
      <h3 className="font-medium">Редактировать сертификат</h3>

      <input
        className="input"
        placeholder="Название"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <div className="space-y-2">
        <div className="text-sm mb-1">Картинка</div>

        <img
          src={currentImage}
          alt="certificate"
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
          Удалить сертификат
        </Button>
      </div>
    </div>
  );
}
