"use client";

import { Button } from "../UI/Button";
import { imageEndpoints } from "@/app/api/config"; 
import { CertificateListProps } from './type/certificate-list-props.type';

export function CertificateList({
  certificates,
  onSelect,
  refresh,
  loading = false,
}: CertificateListProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="text-sm text-gray-500">Список сертификатов</div>

      {certificates.length === 0 ? (
        <div className="text-gray-400 text-sm">Сертификаты не найдены</div>
      ) : (
        <div className="flex flex-col gap-2">
          {certificates.map((c) => (
            <div
              key={c.id}
              onClick={() => onSelect(c)}
              className="p-3 border rounded hover:bg-indigo-50 cursor-pointer flex gap-3 items-center"
            >
              <img
                src={
                  c.image
                    ? imageEndpoints.certificate(c.image)
                    : "/placeholder.png"
                }
                alt={c.title}
                className="w-16 h-16 object-cover rounded"
              />
              <div className="flex-1">
                <div className="font-medium">{c.title}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-center">
        <Button onClick={refresh} disabled={loading}>
          {loading ? "Загрузка..." : "Обновить список"}
        </Button>
      </div>
    </div>
  );
}
