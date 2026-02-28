"use client";

import { useEffect, useRef, useState } from "react";
import { BrandApi } from "@/app/api/brand/brandApi";
import ProductCard from "../ProductCard/ProductCard";
import type { Category } from "../ProductCard/types/types";
import { ResponseGetProduct } from "@/app/api/brand/interface/response-get-product-brand.interface";
import { ResponseProduct } from '@/app/api/product/interface/response-product';

type LoadingMap = Record<number, boolean>;
type OffsetsMap = Record<number, number>;
type HasMoreMap = Record<number, boolean>;
type ErrorMap = Record<number, string | null>;

export function BrandProducts({ brandId }: { brandId: number }) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingInitial, setLoadingInitial] = useState(false);
  const [limit] = useState(8);

  const [loadingPerCategory, setLoadingPerCategory] = useState<LoadingMap>({});
  const [offsets, setOffsets] = useState<OffsetsMap>({});
  const [hasMorePerCategory, setHasMorePerCategory] = useState<HasMoreMap>({});
  const [errorPerCategory, setErrorPerCategory] = useState<ErrorMap>({});

  const slidersRef = useRef<Record<number, HTMLDivElement | null>>({});

  const [edgesVisible, setEdgesVisible] = useState<
    Record<number, { left: boolean; right: boolean }>
  >({});

  const setCategoryLoading = (catId: number, value: boolean) =>
    setLoadingPerCategory((prev) => ({ ...prev, [catId]: value }));
  const setCategoryHasMore = (catId: number, value: boolean) =>
    setHasMorePerCategory((prev) => ({ ...prev, [catId]: value }));
  const setCategoryOffset = (catId: number, value: number) =>
    setOffsets((prev) => ({ ...prev, [catId]: value }));
  const setCategoryError = (catId: number, msg: string | null) =>
    setErrorPerCategory((prev) => ({ ...prev, [catId]: msg }));

  useEffect(() => {
    let cancelled = false;

    const fetchInitial = async () => {
      setLoadingInitial(true);
      try {
        const data: ResponseGetProduct[] = await BrandApi.getProducts(
          brandId,
          limit,
          0,
        );

        if (cancelled) return;
 
        const allCategories = data.flatMap((item) =>
          Array.isArray(item.categories) ? item.categories : [],
        );

        const sorted = allCategories
          .slice()
          .sort(
            (a, b) => (b.products?.length ?? 0) - (a.products?.length ?? 0),
          );

        setCategories(sorted);

        const initialOffsets: OffsetsMap = {};
        const initialHasMore: HasMoreMap = {};
        const initialErrors: ErrorMap = {};

        sorted.forEach((cat) => {
          const count = cat.products?.length ?? 0;
          initialOffsets[cat.id] = count;
          initialHasMore[cat.id] = count >= limit;
          initialErrors[cat.id] = null;
        });

        setOffsets(initialOffsets);
        setHasMorePerCategory(initialHasMore);
        setErrorPerCategory(initialErrors);
      } catch (err) {
        console.error("Ошибка при загрузке продуктов бренда:", err);
        setCategories([]);
      } finally {
        if (!cancelled) setLoadingInitial(false);
      }
    };

    fetchInitial();
    return () => {
      cancelled = true;
    };
  }, [brandId, limit]);

  const loadMore = async (categoryId: number) => {
    const isLoading = loadingPerCategory[categoryId];
    const hasMore = hasMorePerCategory[categoryId] ?? true;
    const offset = offsets[categoryId] ?? 0;

    if (isLoading || !hasMore) return;

    setCategoryLoading(categoryId, true);
    setCategoryError(categoryId, null);

    try {
      const data: ResponseGetProduct[] = await BrandApi.getProducts(
        brandId,
        limit,
        offset,
      );

      const allCategories = data.flatMap((item) =>
        Array.isArray(item.categories) ? item.categories : [],
      );

      const incomingCategory = allCategories.find((c) => c.id === categoryId);

      const newProducts = incomingCategory?.products ?? [];

      if (!incomingCategory || newProducts.length === 0) {
        setCategoryHasMore(categoryId, false);
        return;
      }

      setCategories((prev) =>
        prev.map((cat) => {
          if (cat.id !== categoryId) return cat;
          const existingIds = new Set(
            (cat.products ?? []).map((p: ResponseProduct) => p.id),
          );
          const filtered = newProducts.filter(
            (p: ResponseProduct) => !existingIds.has(p.id),
          );
          return { ...cat, products: [...(cat.products ?? []), ...filtered] };
        }),
      );

      setCategoryOffset(categoryId, offset + newProducts.length);
      setCategoryHasMore(categoryId, newProducts.length >= limit);
    } catch (error: unknown) {
      console.error(`Ошибка при подгрузке категории ${categoryId}:`, error);
 
      const err = error as { response?: { status?: number }; message?: string };
      const status = err.response?.status;

      if (status === 404) {
        setCategoryHasMore(categoryId, false);
        setCategoryError(categoryId, null);
      } else {
        const msg = err.message ?? "Неизвестная ошибка";
        setCategoryError(categoryId, `Ошибка загрузки: ${msg}`);
      }
    } finally {
      setCategoryLoading(categoryId, false);
    }
  };

  const handleShowMore = async (categoryId: number) => {
    await loadMore(categoryId);
    const el = slidersRef.current[categoryId];
    if (!el) return;

    requestAnimationFrame(() => {
      setTimeout(() => {
        el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
      }, 60);
    });
  };

  const scroll = (categoryId: number, direction: "left" | "right") => {
    const container = slidersRef.current[categoryId];
    if (!container) return;

    const scrollAmount = Math.max(260, container.clientWidth * 0.75);
    container.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
    if (
      direction === "right" &&
      container.scrollLeft + container.clientWidth >= container.scrollWidth - 50
    ) {
      loadMore(categoryId);
    }
  };

  const updateEdges = (categoryId: number) => {
    const el = slidersRef.current[categoryId];
    if (!el) return;
    const left = el.scrollLeft > 8;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 8;
    setEdgesVisible((prev) => {
      const prevState = prev[categoryId];
      if (prevState && prevState.left === left && prevState.right === right)
        return prev;
      return { ...prev, [categoryId]: { left, right } };
    });
  };

  useEffect(() => {
    const handlers: Record<number, () => void> = {};
    categories.forEach((cat) => {
      const el = slidersRef.current[cat.id];
      if (!el) return;
      const h = () => updateEdges(cat.id);
      el.addEventListener("scroll", h, { passive: true });
      handlers[cat.id] = h;
      requestAnimationFrame(() => updateEdges(cat.id));
    });

    const onResize = () => {
      categories.forEach((cat) => updateEdges(cat.id));
    };
    window.addEventListener("resize", onResize);
    return () => {
      categories.forEach((cat) => {
        const el = slidersRef.current[cat.id];
        const h = handlers[cat.id];
        if (el && h) el.removeEventListener("scroll", h);
      });
      window.removeEventListener("resize", onResize);
    };
  }, [categories]);

  if (loadingInitial) {
    return (
      <div className="py-12 flex justify-center items-center">
        <span className="text-gray-600">Загрузка продуктов...</span>
      </div>
    );
  }

  if (!categories.length) {
    return (
      <div className="py-12 text-center text-gray-600">
        <p>Продукты не найдены для этого бренда.</p>
      </div>
    );
  }

  return (
    <div className="space-y-20 mt-16 pl-4 sm:pl-[5.5vw] pr-4 sm:pr-[5.5vw]">
      {categories.map((category) => {
        const catLoading = loadingPerCategory[category.id] ?? false;
        const catHasMore = hasMorePerCategory[category.id] ?? false;
        const catError = errorPerCategory[category.id] ?? null;
        const edges = edgesVisible[category.id] ?? {
          left: false,
          right: false,
        };

        const products = category.products ?? [];

        return (
          <section key={category.id} className="relative overflow-visible">
            <h2 className="text-2xl md:text-3xl color-042856 font-bold mb-4 px-2 sm:px-1.4vw">
              {category.name}
            </h2>
            <button
              onClick={() => scroll(category.id, "left")}
              className="hidden sm:flex absolute -left-5 top-1/2 -translate-y-1/2 z-20 bg-white shadow-xl rounded-full w-11 h-11 items-center justify-center hover:scale-110 transition"
              aria-label={`scroll-${category.id}-left`}
            >
              ←
            </button>
            <button
              onClick={() => scroll(category.id, "right")}
              className="hidden sm:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 bg-white shadow-xl rounded-full w-11 h-11 items-center justify-center hover:scale-110 transition"
              aria-label={`scroll-${category.id}-right`}
            >
              →
            </button>
            <div
              aria-hidden
              className={`pointer-events-none absolute top-0 bottom-0 left-0 w-14 z-20 transition-opacity duration-300 ${
                edges.left ? "opacity-100" : "opacity-0"
              }`}
            >
              <div
                className="h-full"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 60%)",
                }}
              />
            </div>
            <div
              aria-hidden
              className={`pointer-events-none absolute top-0 bottom-0 right-0 w-14 z-20 transition-opacity duration-300 ${
                edges.right ? "opacity-100" : "opacity-0"
              }`}
            >
              <div
                className="h-full"
                style={{
                  background:
                    "linear-gradient(270deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 60%)",
                }}
              />
            </div>

            <div
              ref={(el) => {
                slidersRef.current[category.id] = el;
              }}
              className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar scroll-smooth pt-3 pb-5 px-1 sm:px-0"
            >
              {products.length > 0 ? (
                products.map((product) => (
                  <div
                    key={product.id}
                    className="flex-shrink-0 w-[78vw] max-w-[260px] sm:w-[280px] sm:max-w-[280px] md:w-[320px] md:max-w-[320px]"
                  >
                    <ProductCard product={product} />
                  </div>
                ))
              ) : (
                <div className="p-6 text-gray-500">
                  Продуктов в этой категории нет.
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center gap-4">
              {catError && (
                <div className="text-red-500 text-sm">
                  {catError}
                  <button
                    className="ml-3 underline"
                    onClick={() => loadMore(category.id)}
                  >
                    Повторить
                  </button>
                </div>
              )}

              {!catError && catHasMore && (
                <div className="ml-auto">
                  <button
                    onClick={() => handleShowMore(category.id)}
                    disabled={catLoading}
                    className="px-4 py-2 bg-[#1787E7] text-white rounded hover:bg-blue-600 disabled:opacity-50"
                  >
                    {catLoading ? "Загрузка..." : "Показать ещё"}
                  </button>
                </div>
              )}

              {!catError && !catHasMore && (
                <div className="mt-4 flex items-center gap-4 px-2 sm:px-0">
                  Больше нет товаров
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export default BrandProducts;
