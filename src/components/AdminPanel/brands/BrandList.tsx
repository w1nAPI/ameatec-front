"use client";

import { Button } from "../UI/Button";
import { imageEndpoints } from "@/app/api/config";
import { BrandListProps } from "./interface/brand-list-props.interface";

const resolveBrandImage = (image?: string | null): string => {
  if (!image) return "/placeholder.png";
  if (image.startsWith("http://") || image.startsWith("https://")) return image;

  const ep = imageEndpoints as unknown as {
    brand?: (value: string) => string;
  };

  if (typeof ep.brand === "function") {
    return ep.brand(image);
  }

  return image;
};

export function BrandList({
  brands,
  onSelect,
  refresh,
  loading = false,
}: BrandListProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="text-sm text-gray-500">Список брендов</div>

      {brands.length === 0 ? (
        <div className="text-sm text-gray-400 italic">Бренды не найдены</div>
      ) : (
        <div className="flex flex-col gap-2">
          {brands.map((b) => {
            const bindsCount = b.descriptionCategories?.length ?? 0;
            const hasBinds = bindsCount > 0;

            const isUpdated =
              new Date(b.createdAt).getTime() !==
              new Date(b.updatedAt).getTime();

            return (
              <div
                key={b.id}
                onClick={() => onSelect(b)}
                className="p-3 border rounded-2xl hover:bg-indigo-50 cursor-pointer flex flex-col sm:flex-row gap-3 sm:items-center transition-all"
              >
                <img
                  src={
                    b.image ? imageEndpoints.brand(b.image) : "/placeholder.png"
                  }
                  alt={b.name}
                  className="h-16 w-16 sm:h-20 sm:w-auto rounded object-contain flex-shrink-0"
                />

                <div className="flex-1 flex flex-col gap-1">
                  <div className="font-medium text-base">{b.name}</div>
                  <div className="text-xs text-gray-500">Цвет: {b.color}</div>

                  <div className="text-xs flex flex-wrap gap-2">
                    <span
                      className={`font-medium ${
                        hasBinds ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {hasBinds ? `Привязок: ${bindsCount}` : "Не привязан"}
                    </span>

                    <span className="text-gray-400 whitespace-nowrap text-xs flex flex-col sm:flex-row gap-2">
                      <span>
                        Создано:{" "}
                        {new Date(b.createdAt).toLocaleString([], {
                          dateStyle: "short",
                          timeStyle: "short",
                        })}
                      </span>
                      <span>
                        Обновлено:{" "}
                        {new Date(b.updatedAt).toLocaleString([], {
                          dateStyle: "short",
                          timeStyle: "short",
                        })}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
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
