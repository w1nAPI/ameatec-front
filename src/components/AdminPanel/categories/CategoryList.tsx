"use client";

import { Button } from "../UI/Button";
import { imageEndpoints } from "@/app/api/config";
import { CategoryListProps } from "./interface/category-list-props.interface";

const resolveCategoryImage = (image?: string | null): string => {
  if (!image) return "/placeholder.png";
  if (image.startsWith("http://") || image.startsWith("https://")) return image;

  const ep = imageEndpoints as unknown as {
    category?: (value: string) => string;
  };

  if (typeof ep.category === "function") {
    return ep.category(image);
  }

  return image;
};

export function CategoryList({
  items,
  onSelect,
  refresh,
  loading = false,
}: CategoryListProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="text-sm text-gray-500">Список категорий</div>

      {items.length === 0 ? (
        <div className="text-sm text-gray-400 italic">Категории не найдены</div>
      ) : (
        <div className="flex flex-col gap-2">
          {items.map((c) => {
            const isContent = c.type === "CONTENT";

            const contentCount = c.contentBlocks?.length ?? 0;
            const descriptionCount = c.descriptionCategories?.length ?? 0;
            const hasDescriptions = descriptionCount > 0;
            const hasContent = contentCount > 0;

            const isUpdated =
              new Date(c.createdAt).getTime() !==
              new Date(c.updatedAt).getTime();

            return (
              <div
                key={c.id}
                onClick={() => onSelect(c)}
                className="p-3 border rounded-2xl hover:bg-indigo-50 cursor-pointer flex flex-col sm:flex-row gap-3 sm:items-center transition-all"
              >
                <img
                  src={resolveCategoryImage(c.image)}
                  alt={c.name}
                  className="w-14 h-14 rounded object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "/placeholder.png";
                  }}
                />

                <div className="flex-1 flex flex-col gap-1">
                  <div className="font-medium text-base">{c.name}</div>
                  <div className="text-xs text-gray-500">Тип: {c.type}</div>

                  <div className="text-xs flex flex-wrap gap-2">
                    {!isContent ? (
                      <span
                        className={`font-medium ${hasDescriptions ? "text-green-600" : "text-red-600"}`}
                      >
                        Подкатегорий:{" "}
                        {descriptionCount > 0 ? descriptionCount : "Нет"}
                      </span>
                    ) : (
                      <span
                        className={`font-medium ${hasContent ? "text-green-600" : "text-red-600"}`}
                      >
                        Контент блоков: {contentCount > 0 ? contentCount : "Нет"}
                      </span>
                    )}

                    <span className="text-gray-400 whitespace-nowrap text-xs">
                      {isUpdated
                        ? `Обновлено: ${new Date(c.updatedAt).toLocaleString([], { dateStyle: "short", timeStyle: "short" })}`
                        : `Создано: ${new Date(c.createdAt).toLocaleString([], { dateStyle: "short", timeStyle: "short" })}`}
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
