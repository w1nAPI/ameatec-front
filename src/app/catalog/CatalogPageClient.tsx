"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import FilterDrawer from "@/components/FilterDrawer/FilterDrawer";
import { ProductApi } from "../api/product/productApi";
import ProductCard from "@/components/ProductCard/ProductCard";
import { SelectedFilters } from "@/components/FilterDrawer/type/SelectedFilters.types";
import { ResponseProduct } from "../api/product/interface/response-product";

const LIMIT = 24;

const toNumber = (v: string | null): number | undefined => {
  if (!v) return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
};

const readFiltersFromUrl = (sp: URLSearchParams): SelectedFilters => ({
  q: sp.get("q") ?? "",
  brandId: toNumber(sp.get("brand") ?? sp.get("brandId")),
  descriptionCategoryId: toNumber(
    sp.get("desc") ?? sp.get("descriptionCategoryId"),
  ),
  typeId: toNumber(sp.get("type") ?? sp.get("typeId")),
  categoryId: toNumber(sp.get("category") ?? sp.get("categoryId")),
});

const buildQuery = (filters: SelectedFilters, page: number) => {
  const p = new URLSearchParams();
  if (filters.q?.trim()) p.set("q", filters.q.trim());
  if (filters.brandId) p.set("brand", String(filters.brandId));
  if (filters.descriptionCategoryId)
    p.set("desc", String(filters.descriptionCategoryId));
  if (filters.typeId) p.set("type", String(filters.typeId));
  if (filters.categoryId) p.set("category", String(filters.categoryId));
  if (page > 1) p.set("page", String(page));
  return p.toString();
};

export default function CatalogPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [products, setProducts] = useState<ResponseProduct[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const loaderRef = useRef<HTMLDivElement | null>(null);

  const filters = useMemo(
    () => readFiltersFromUrl(searchParams as unknown as URLSearchParams),
    [searchParams],
  );

  const totalPages = Math.max(1, Math.ceil(total / LIMIT));

  const updateUrl = useCallback(
    (nextFilters: SelectedFilters, nextPage = 1) => {
      const q = buildQuery(nextFilters, nextPage);
      router.replace(q ? `/catalog?${q}` : "/catalog", { scroll: false });
    },
    [router],
  );

  const loadProducts = useCallback(
    async (nextPage: number) => {
      setLoading(true);
      try {
        const res = await ProductApi.searchFilteredProducts({
          q: filters.q?.trim() || undefined,
          brandId: filters.brandId,
          descriptionCategoryId: filters.descriptionCategoryId,
          typeId: filters.typeId,
          categoryId: filters.categoryId,
          limit: LIMIT,
          offset: (nextPage - 1) * LIMIT,
        });

        const nextProducts = res.items ?? [];
        const nextTotal = res.total ?? nextProducts.length;

        setProducts((prev) =>
          nextPage === 1 ? nextProducts : [...prev, ...nextProducts],
        );
        setTotal(nextTotal);
        setPage(nextPage);
      } finally {
        setLoading(false);
      }
    },
    [filters],
  );

  useEffect(() => {
    loadProducts(1);
  }, [filters, loadProducts]);

  useEffect(() => {
    if (!loaderRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !loading && page < totalPages) {
          loadProducts(page + 1);
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [loaderRef, loading, page, totalPages, loadProducts]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_15%_0%,#eef2ff,transparent_35%),radial-gradient(circle_at_85%_0%,#ecfeff,transparent_35%),#f8fafc]">
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-zinc-200 bg-white/85 p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)] backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Каталог</h1>
              <p className="mt-1 text-sm text-zinc-600">Найдено: {total}</p>
            </div>

            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="rounded-xl bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-800 active:scale-[0.98]"
            >
              Фильтры
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}

            {loading &&
              Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-[380px] animate-pulse rounded-2xl bg-zinc-200/60"
                />
              ))}

            {!loading && products.length === 0 && (
              <div className="col-span-full rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center text-zinc-600">
                По вашему запросу ничего не найдено
              </div>
            )}
          </div>

          <div ref={loaderRef} className="h-8 w-full" />
        </div>
      </section>

      <FilterDrawer
        key={`${filters.brandId ?? ""}-${filters.descriptionCategoryId ?? ""}-${filters.typeId ?? ""}-${filters.categoryId ?? ""}-${filters.q ?? ""}`}
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        client={{
          getFilteredOptionsFull: ProductApi.getFilteredOptionsFull,
        }}
        initial={filters}
        onApply={(next) => updateUrl(next, 1)}
      />
    </main>
  );
}
