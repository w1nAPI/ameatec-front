"use client";

import { Button } from "../UI/Button";
import { DescriptionCategoryListProps } from "./interface/description-category-list-props.interface";

export function DescriptionCategoryList({
  items,
  onSelect,
  refresh,
  loading = false,
}: DescriptionCategoryListProps) {
  const formatDate = (date: string | Date) => {
    const d = new Date(date);
    return d.toLocaleString("ru-RU");
  };

  const isSameDate = (a: string | Date, b: string | Date) => {
    return new Date(a).getTime() === new Date(b).getTime();
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="text-sm text-gray-500">Список подкатегорий</div>

      {items.length === 0 ? (
        <div className="text-gray-400 text-sm italic">
          Подкатегорий не найдены
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {items.map((d) => {
            const showUpdated =
              d.updatedAt && !isSameDate(d.createdAt, d.updatedAt);

            const hasTypes = d.categoryTypes?.length > 0;
            const hasCategory = Boolean(d.categoryId);
            const hasBrands = d.brands?.length > 0;

            return (
              <div
                key={d.id}
                onClick={() => onSelect(d)}
                className="p-3 border rounded-2xl hover:bg-indigo-50 cursor-pointer transition-all flex flex-col gap-1"
              >
                <div className="font-medium text-base">{d.name}</div>

                <div className="text-xs flex flex-wrap gap-2 items-center">
                  <span
                    className={
                      hasTypes
                        ? "text-green-600 font-medium"
                        : "text-red-600 font-medium"
                    }
                  >
                    {hasTypes
                      ? `Типов: ${d.categoryTypes.length}`
                      : "Нет связанных типов"}
                  </span>

                  <span className="text-xs text-gray-400 mt-1">|</span>

                  <span
                    className={
                      hasCategory
                        ? "text-green-600 font-medium"
                        : "text-red-600 font-medium"
                    }
                  >
                    {hasCategory
                      ? "Привязана к категории"
                      : "Нет привязки к категории"}
                  </span>

                  <span className="text-xs text-gray-400 mt-1">|</span>

                  <span
                    className={
                      hasBrands
                        ? "text-green-600 font-medium"
                        : "text-red-600 font-medium"
                    }
                  >
                    {hasBrands
                      ? `Брендов: ${d.brands.length}`
                      : "Нет привязки к бренду"}
                  </span>
                </div>

                <div className="text-xs text-gray-400 mt-1">
                  Создано: {formatDate(d.createdAt)}
                  {showUpdated && <> | Обновлено: {formatDate(d.updatedAt)}</>}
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
