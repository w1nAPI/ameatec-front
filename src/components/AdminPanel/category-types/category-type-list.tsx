"use client";

import { Button } from "../UI/Button";
import { CategoryTypeListProps } from "./interface/category-type-list-props.interface";

export function CategoryTypeList({
  categories,
  onSelect,
  refresh,
  loading = false,
}: CategoryTypeListProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-sm text-gray-500">Список типов категорий</div>

      {categories.length === 0 ? (
        <div className="text-gray-400 text-sm italic">
          Типы категорий не найдены
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {categories.map((c) => {
            const isUpdated =
              new Date(c.createdAt).getTime() !==
              new Date(c.updatedAt).getTime();

            const descriptions = c.descriptionCategory ?? [];
            const hasDescriptions = descriptions.length > 0;

            return (
              <div
                key={c.id}
                onClick={() => onSelect(c)}
                className="p-4 border rounded-2xl shadow-sm hover:shadow-md hover:bg-indigo-50 cursor-pointer transition-all flex flex-col sm:flex-row justify-between gap-2"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <div className="font-medium text-base">{c.name}</div>
                  <div className="text-xs text-gray-500">
                    Ozon ID: {c.ozonId ?? "—"}
                  </div>
                  <div
                    className={`text-xs font-medium ${hasDescriptions ? "text-green-600" : "text-red-600"}`}
                  >
                    {hasDescriptions
                      ? `Под категорий: ${descriptions.length}`
                      : "Нет связей"}
                  </div>
                </div>

                <div className="text-xs text-gray-400 whitespace-nowrap text-right sm:text-left">
                  {isUpdated
                    ? `Обновлено: ${new Date(c.updatedAt).toLocaleString([], { dateStyle: "short", timeStyle: "short" })}`
                    : `Создано: ${new Date(c.createdAt).toLocaleString([], { dateStyle: "short", timeStyle: "short" })}`}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="flex justify-center pt-2">
        <Button
          className="w-full sm:w-auto"
          onClick={refresh}
          disabled={loading}
        >
          {loading ? "Загрузка..." : "Обновить список"}
        </Button>
      </div>
    </div>
  );
}
