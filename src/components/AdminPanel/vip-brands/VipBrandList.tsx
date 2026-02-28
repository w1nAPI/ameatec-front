"use client";

import { Button } from "../UI/Button";
import { imageEndpoints } from "@/app/api/config";
import { VipBrandListProps } from "./interface/vip-brand-list-props.interface";

export function VipBrandList({
  brands,
  onSelect,
  refresh,
  loading = false,
}: VipBrandListProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="text-sm text-gray-500">Список VIP брендов</div>

      {brands.length === 0 ? (
        <div className="text-gray-400 text-sm">VIP бренды не найдены</div>
      ) : (
        <div className="flex flex-col gap-2">
          {brands.map((b) => (
            <div
              key={b.id}
              onClick={() => onSelect(b)}
              className="p-3 border rounded hover:bg-indigo-50 cursor-pointer flex gap-3 items-center"
            >
              <img
                src={
                  b.image
                    ? imageEndpoints.vipBrand(b.image)
                    : "/placeholder.png"
                }
                alt={b.title}
                className="w-16 h-16 object-cover rounded"
              />
              <div className="font-medium">{b.title}</div>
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
