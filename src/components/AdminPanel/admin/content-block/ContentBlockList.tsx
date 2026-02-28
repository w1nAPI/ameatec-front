"use client";

import { useState, useEffect, useCallback } from "react";
import { ResponseContentBlock } from "@/app/api/content-block/interface/response-content-block.interface";
import { ContentBlockApi } from "@/app/api/content-block/ContentBlockApi";
import { Button } from "../../UI/Button";
import { imageEndpoints } from "@/app/api/config";
import { CategoryApi } from "@/app/api/category/categoryApi";
import { Props } from "./interface/props.interface";
import { ResponseCategory } from "@/app/api/category/interface/response-category.interface";

function debounce<F extends (...args: unknown[]) => void>(
  func: F,
  delay: number,
) {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<F>): void => {
    clearTimeout(timer);
    timer = setTimeout(() => func(...args), delay);
  };
}
export function ContentBlockList({
  blocks,
  onSelect,
  refresh,
  loading,
}: Props) {
  const [categories, setCategories] = useState<ResponseCategory[]>([]);
  const [orders, setOrders] = useState<Record<number, number>>({});

  useEffect(() => {
    CategoryApi.getAll().then((data) => {
      const contentCategories = data.filter((c) => c.type === "CONTENT");
      setCategories(contentCategories);
    });
  }, []);

  useEffect(() => {
    const newOrders: Record<number, number> = {};
    blocks.forEach((b) => (newOrders[b.id] = b.order));
    setOrders(newOrders);
  }, [blocks]);

  const groupedBlocks = blocks.reduce(
    (acc: Record<number, ResponseContentBlock[]>, block) => {
      if (!acc[block.categoryId ?? 0]) acc[block.categoryId ?? 0] = [];
      acc[block.categoryId ?? 0].push(block);
      return acc;
    },
    {},
  );

  Object.values(groupedBlocks).forEach((arr) =>
    arr.sort((a, b) => (orders[a.id] ?? a.order) - (orders[b.id] ?? b.order)),
  );

  const getCategoryName = (id: number | null) => {
    const cat = categories.find((c) => c.id === id);
    return cat ? cat.name : `Категория ${id}`;
  };

  const saveOrderDebounced = useCallback(
    debounce((...args: unknown[]) => {
      const [id, value] = args as [number, number];
      (async () => {
        try {
          await ContentBlockApi.update(id, { order: value });
          refresh();
        } catch (err) {
          console.error(err);
        }
      })();
    }, 300),
    [],
  );
  return (
    <div className="flex flex-col gap-3">
      <div className="text-sm text-gray-500">Список контент блоков</div>

      {blocks.length === 0 ? (
        <div className="text-gray-400 text-sm">Блоки не найдены</div>
      ) : (
        <div className="flex flex-col gap-4">
          {Object.entries(groupedBlocks).map(([categoryId, catBlocks]) => {
            const maxOrder = catBlocks.length;
            const orderOptions = Array.from(
              { length: maxOrder },
              (_, i) => i + 1,
            );

            return (
              <div key={categoryId}>
                <div className="font-medium text-gray-600 mb-2">
                  {getCategoryName(Number(categoryId))}
                </div>
                <div className="flex flex-col gap-2">
                  {catBlocks.map((b, index) => (
                    <div
                      key={b.id}
                      className="p-3 border rounded hover:bg-indigo-50 flex gap-3 items-center"
                    >
                      <img
                        src={
                          imageEndpoints.contentBlock(b.image) ||
                          "/placeholder.png"
                        }
                        alt={b.title}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">
                            {index + 1}. {b.title}
                          </span>
                          <select
                            className="input w-20 text-sm"
                            value={orders[b.id]}
                            onChange={(e) => {
                              const value = Number(e.target.value);
                              setOrders((prev) => ({ ...prev, [b.id]: value }));
                              saveOrderDebounced(b.id, value);
                            }}
                          >
                            {orderOptions.map((o) => (
                              <option key={o} value={o}>
                                {o}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="text-xs text-gray-500">
                          Layout: {b.layout}
                        </div>
                      </div>
                      <Button onClick={() => onSelect(b)}>Редактировать</Button>
                    </div>
                  ))}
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
