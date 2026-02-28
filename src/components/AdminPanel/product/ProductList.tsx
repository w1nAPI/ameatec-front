"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ProductApi } from "@/app/api/product/productApi";
import { Button } from "../UI/Button";
import { IMAGE_URL, imageEndpoints } from "@/app/api/config";
import { ResponseProduct } from "@/app/api/product/interface/response-product";
const LIMIT = 20;
const PLACEHOLDER = "/placeholder.png";

function getImageSrc(p: ResponseProduct) {
  const primary = p?.primaryImage?.[0];
  if (!primary) return PLACEHOLDER;

  if (p.useStoredFile) return imageEndpoints.product(primary);
  if (p.storedFile?.primaryImage?.[0]) return p.storedFile.primaryImage[0];
  if (typeof primary === "string" && /^https?:\/\//.test(primary))
    return primary;

  return `${IMAGE_URL}/${primary}`;
}

const getTypeName = (p: ResponseProduct) =>
  p?.typeName ?? p?.typeName ?? null;
const getBrandName = (p: ResponseProduct) =>
  p?.brand?.name ?? p?.brand?.name ?? null;
const getCategoryName = (p: ResponseProduct) =>
  p?.descriptionCategory?.name ?? p?.descriptionCategory?.name ?? null;

export function ProductList({
  onSelect,
}: {
  onSelect: (product: ResponseProduct) => void;
}) {
  const [items, setItems] = useState<ResponseProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [unlinkedOnly, setUnlinkedOnly] = useState(false);

  const fetchProducts = useCallback(
    async (query = "", reset = false) => {
      if (reset) {
        setItems([]);
        setOffset(0);
        setTotal(0);
      }

      setLoading(true);
      try {
        const currentOffset = reset ? 0 : offset;
        const dto = { q: query, offset: currentOffset, limit: LIMIT };
        let res;

        if (unlinkedOnly) {
          res = query.trim()
            ? await ProductApi.searchMissingRelations(dto)
            : await ProductApi.findUnlinked(currentOffset, LIMIT);
        } else {
          res = query.trim()
            ? await ProductApi.searchProducts(dto)
            : await ProductApi.getAll(currentOffset, LIMIT);
        }

        const newItems = res?.items ?? [];
        setItems((prev) =>
          reset
            ? (newItems as ResponseProduct[])
            : [...prev, ...(newItems as ResponseProduct[])],
        );
        setTotal(res?.total ?? 0);
        setOffset((prev) => (reset ? newItems.length : prev + newItems.length));
      } catch (err) {
        console.error("Ошибка загрузки продуктов", err);
      } finally {
        setLoading(false);
      }
    },
    [offset, unlinkedOnly],
  );

  useEffect(() => {
    fetchProducts(search, true);
  }, [unlinkedOnly]);

  const handleSearch = () => fetchProducts(search, true);
  const handleLoadMore = () => {
    if (offset >= total) return;
    fetchProducts(search, false);
  };

  return (
    <div className="flex flex-col gap-3 px-2 sm:px-0 w-full overflow-hidden">
      <div className="flex flex-col sm:flex-row gap-2 items-stretch w-full">
        <input
          type="text"
          placeholder="Поиск по имени или типу..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input w-full sm:flex-1"
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />

        <div className="flex gap-2 items-center flex-col sm:flex-row w-full sm:w-auto">
          <Button onClick={handleSearch} className="w-full sm:w-auto">
            Поиск
          </Button>

          <label className="flex items-center gap-2 text-sm mt-2 sm:mt-0">
            <input
              type="checkbox"
              checked={unlinkedOnly}
              onChange={(e) => setUnlinkedOnly(e.target.checked)}
              className="h-4 w-4"
            />
            <span className="select-none">Только непривязанные</span>
          </label>
        </div>
      </div>

      {loading && items.length === 0 ? (
        <div className="text-center text-gray-500">Загрузка продуктов...</div>
      ) : items.length === 0 ? (
        <div className="text-center text-gray-400">Продукты не найдены</div>
      ) : (
        <div className="flex flex-col gap-3 max-h-[70vh] overflow-auto w-full">
          {items.map((p) => (
            <div
              key={p.id}
              onClick={() => onSelect(p)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                (e.key === "Enter" || e.key === " ") && onSelect(p)
              }
              className="p-3 rounded-lg border border-gray-200 hover:bg-indigo-50 cursor-pointer transition flex flex-col sm:flex-row gap-2 items-start w-full box-border"
            >
              <img
                src={getImageSrc(p)}
                alt={p.name}
                className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded flex-shrink-0"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = PLACEHOLDER;
                }}
              />

              <div className="flex-1 flex flex-col gap-1 min-w-0 break-words">
                <div className="font-semibold text-sm sm:text-base break-words">
                  {p.name}
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-1 text-xs sm:text-sm">
                  <div
                    className={`rounded px-2 py-0.5 break-words ${
                      !getTypeName(p)
                        ? "bg-red-50 text-red-600"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    Тип: {getTypeName(p) || "нет привязки"}
                  </div>
                  <div className="whitespace-normal break-words">
                    {p.oldPrice ? (
                      <>
                        <span className="line-through text-gray-400 mr-1 text-xs break-words">
                          {p.oldPrice} ₽
                        </span>
                        <span className="font-semibold break-words">
                          {p.price} ₽
                        </span>
                      </>
                    ) : (
                      <span className="font-semibold break-words">
                        {p.price} ₽
                      </span>
                    )}
                  </div>
                  <div
                    className={`rounded px-2 py-0.5 break-words ${
                      !getBrandName(p)
                        ? "bg-red-50 text-red-600"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    Бренд: {getBrandName(p) || "нет привязки"}
                  </div>
                  <div
                    className={`rounded px-2 py-0.5 break-words ${
                      !getCategoryName(p)
                        ? "bg-red-50 text-red-600"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    Категория: {getCategoryName(p) || "нет привязки"}
                  </div>
                </div>

                <div className="text-xs text-gray-400 mt-1 break-words">
                  Обновлено:{" "}
                  {p.updatedAt ? new Date(p.updatedAt).toLocaleString() : "—"}
                </div>
              </div>
            </div>
          ))}

          {offset < total && (
            <div className="flex justify-center mt-2 w-full">
              <Button
                onClick={handleLoadMore}
                disabled={loading}
                className="w-full sm:w-44"
              >
                {loading ? "Загрузка..." : "Загрузить ещё"}
              </Button>
            </div>
          )}
        </div>
      )}

      <div className="text-right text-xs sm:text-sm text-gray-500 mt-1 w-full break-words">
        Всего продуктов: {total}
      </div>
    </div>
  );
}
