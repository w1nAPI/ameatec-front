"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ProductApi } from "@/app/api/product/productApi";
import { imageEndpoints } from "@/app/api/config";
import ProductsList from "@/components/ProductsList/ProductsList";
import QuestionForm from "@/components/QuestionForm/QuestionForm";
import { ProductDetail } from "./type/product-detail.type";
import { ResponseProduct } from '@/app/api/product/interface/response-product';

const isAbsoluteUrl = (s?: string | null) =>
  typeof s === "string" && /^https?:\/\//i.test(s);

const formatPrice = (value?: number | null) =>
  typeof value === "number"
    ? `${new Intl.NumberFormat("ru-RU").format(value)} ₽`
    : "Цена по запросу";

const normalizeProduct = (
  raw: ResponseProduct | null | undefined,
): ProductDetail | null => {
  console.log("Raw product data:", raw);
  if (!raw) return null;
  return raw as ProductDetail;
};

export default function ProductPage() {
  const params = useParams();
  const rawId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const id = rawId ? Number(rawId) : NaN;

  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);

  useEffect(() => {
    if (!Number.isFinite(id)) {
      setError("Некорректный id товара");
      setLoading(false);
      return;
    }
    let mounted = true;
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await ProductApi.getById(id);
        if (!mounted) return;
        const normalized = normalizeProduct(data);
        if (!normalized) {
          console.log("Normalized product:", normalized);
          setError("Товар не найден");
          setProduct(null);
          return;
        }
        setProduct(normalized);
      } catch (e) {
        if (!mounted) return;
        console.error(e);
        setError("Не удалось загрузить товар");
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, [id]);

  const category = useMemo(() => {
    const raw = product?.descriptionCategory?.categories;
    console.log("Raw category:", raw);
    if (!raw) return null;
    if (Array.isArray(raw)) return raw[0] ?? null;
    return raw;
  }, [product]);

  const resolveImageUrl = (src?: string | null) => {
    if (!src) return "/placeholder.png";
    if (isAbsoluteUrl(src)) return src;
    return imageEndpoints.product(src);
  };
  const gallery = useMemo(() => {
    if (!product) return ["/placeholder.png"];
    console.log("Product images:", product.images, product.primaryImage);
    const allImages: string[] = [];

    if (Array.isArray(product.primaryImage)) {
      allImages.push(...product.primaryImage);
    }

    if (Array.isArray(product.images)) {
      product.images.forEach((img) => {
        if (!allImages.includes(img)) allImages.push(img);
      });
    }

    if (allImages.length === 0) return ["/placeholder.png"];
    return allImages.map(resolveImageUrl);
  }, [product]);

  useEffect(() => {
    setActiveImage(0);
  }, [product?.id, gallery.length]);

  const brandImageSrc = (src?: string | null) =>
    src
      ? isAbsoluteUrl(src)
        ? src
        : imageEndpoints.brand(src)
      : "/placeholder.png";

  if (loading)
    return (
      <main className="min-h-screen px-4 py-10">
        <div className="max-w-7xl mx-auto grid gap-6 lg:grid-cols-12 animate-pulse">
          <div className="lg:col-span-7 rounded-3xl border bg-zinc-100 p-4">
            <div className="h-[320px] sm:h-[440px] rounded-2xl bg-zinc-200" />
            <div className="mt-2 flex gap-2 justify-center">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="w-12 h-12 rounded-md bg-zinc-200" />
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl border bg-zinc-100 p-5 space-y-3">
              <div className="h-6 w-32 bg-zinc-200 rounded-full" />
              <div className="h-8 w-full bg-zinc-200 rounded-md" />
              <div className="h-6 w-24 bg-zinc-200 rounded-md" />
              <div className="h-10 w-full bg-zinc-200 rounded-xl" />
              <div className="h-10 w-full bg-zinc-200 rounded-xl" />
            </div>
          </div>
          <div className="lg:col-span-12 mt-6 rounded-3xl border bg-zinc-100 p-6 space-y-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-4 w-full bg-zinc-200 rounded-md" />
            ))}
          </div>
        </div>
      </main>
    );
  if (!product) {
    return (
      <main className="min-h-screen px-4 py-10 flex items-center justify-center">
        <p className="text-xl text-zinc-500">Товар не найден</p>
      </main>
    );
  }
  return (
    <main className="min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-5 flex items-center gap-3 text-sm text-zinc-500">
          <Link href="/catalog" className="hover:text-zinc-900">
            Каталог
          </Link>
          <span>/</span>
          <span className="text-zinc-800">Товар {product.name}</span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <section className="lg:col-span-7 rounded-3xl border bg-white p-4">
            <div
              className="relative h-[320px] sm:h-[440px] overflow-hidden rounded-2xl bg-zinc-100 cursor-zoom-in"
              onClick={() => setIsGalleryModalOpen(true)}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 z-0 transform scale-105 filter blur-2xl pointer-events-none"
                style={{
                  backgroundImage: `url(${gallery[activeImage]})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div className="absolute inset-0 z-10 bg-black/20 pointer-events-none" />
              <img
                src={gallery[activeImage]}
                alt={product.name ?? "Товар"}
                className="relative z-20 h-full w-full object-contain"
                onError={(e) =>
                  ((e.currentTarget as HTMLImageElement).src =
                    "/placeholder.png")
                }
              />
            </div>

            {gallery.length > 1 && (
              <div className="mt-2 flex gap-2 justify-center">
                {gallery.map((img, idx) => (
                  <button
                    key={idx}
                    className={`w-12 h-12 border rounded-md overflow-hidden ${
                      idx === activeImage ? "border-black" : "border-zinc-300"
                    }`}
                    onClick={() => setActiveImage(idx)}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </section>
          <section className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl border bg-white p-5">
              {product.brand?.name && (
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border bg-zinc-50 px-2.5 py-1.5">
                  <span className="h-5 w-5 overflow-hidden rounded-full border bg-white">
                    <img
                      src={brandImageSrc(product.brand.image)}
                      alt={product.brand.name}
                      className="h-full w-full object-contain"
                      onError={(e) =>
                        ((e.currentTarget as HTMLImageElement).src =
                          "/placeholder.png")
                      }
                    />
                  </span>
                  <span className="text-xs font-medium text-zinc-800">
                    {product.brand.name}
                  </span>
                </div>
              )}

              <h1 className="text-2xl font-bold">
                {product.name ?? "Без названия"}
              </h1>

              <div className="mt-4 flex items-end gap-3">
                <span className="text-3xl font-bold">
                  {formatPrice(product.price)}
                </span>
                {typeof product.oldPrice === "number" &&
                  typeof product.price === "number" &&
                  product.oldPrice > product.price && (
                    <span className="pb-1 text-lg text-zinc-400 line-through">
                      {formatPrice(product.oldPrice)}
                    </span>
                  )}
              </div>

              <div className="mt-4 grid gap-2 text-sm">
                <div className="rounded-xl border bg-zinc-50 px-3 py-2">
                  <span className="text-zinc-500">Статус:</span>{" "}
                  <span className="font-medium text-zinc-900">
                    {product.statusName ||
                      (product.hasStock ? "В наличии" : "Нет в наличии")}
                  </span>
                </div>

                {category?.name && (
                  <div className="rounded-xl border bg-zinc-50 px-3 py-2">
                    <span className="text-zinc-500">Категория:</span>{" "}
                    <span className="font-medium text-zinc-900">
                      {category.name}
                    </span>
                  </div>
                )}

                {product.descriptionCategory?.name && (
                  <div className="rounded-xl border bg-zinc-50 px-3 py-2">
                    <span className="text-zinc-500">Подкатегория:</span>{" "}
                    <span className="font-medium text-zinc-900">
                      {product.descriptionCategory.name}
                    </span>
                  </div>
                )}

                {(product.type?.name || product.typeName) && (
                  <div className="rounded-xl border bg-zinc-50 px-3 py-2">
                    <span className="text-zinc-500">Тип:</span>{" "}
                    <span className="font-medium text-zinc-900">
                      {product.type?.name || product.typeName}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-5 flex gap-2 flex-wrap">
                {product.ozonLink && (
                  <a
                    href={product.ozonLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center rounded-xl bg-black px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    Открыть на Ozon
                  </a>
                )}

                <a
                  href={`mailto:amitec-m@yandex.ru?subject=Оплата%20по%20безналу%20-%20ID%20${product.name}`}
                  className="inline-flex items-center justify-center rounded-xl border px-4 py-2.5 text-sm font-semibold text-zinc-800"
                >
                  Оплатить по безналу
                </a>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center justify-center rounded-xl bg-zinc-900 text-white px-4 py-2.5 text-sm font-semibold"
                >
                  Задать вопрос
                </button>
              </div>
            </div>
          </section>
        </div>

        <section className="mt-6 rounded-3xl border bg-white p-6">
          <h2 className="text-xl font-bold">Описание</h2>
          <div className="mt-4 prose max-w-none">
            {product.description ? (
              <div dangerouslySetInnerHTML={{ __html: product.description }} />
            ) : (
              <p className="text-zinc-600">Описание отсутствует</p>
            )}
          </div>
        </section>
        {isModalOpen && (
          <Modal onClose={() => setIsModalOpen(false)}>
            <QuestionForm
              onClose={() => setIsModalOpen(false)}
              defaultName={product?.name ?? ""}
            />
          </Modal>
        )}

        {isGalleryModalOpen && (
          <GalleryModal
            images={gallery}
            activeIndex={activeImage}
            onClose={() => setIsGalleryModalOpen(false)}
            onSelect={(idx) => setActiveImage(idx)}
          />
        )}
      </div>
      <ProductsList
        brandId={product.brand?.id}
        categoryId={category?.id}
        descriptionCategoryId={product.descriptionCategory?.id}
        typeId={product.type?.id}
      />
    </main>
  );
}

function Modal({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden
      />
      <div className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
        <button
          type="button"
          aria-label="Закрыть"
          onClick={onClose}
          className="absolute right-3 top-3 rounded-md px-2 py-1 text-zinc-600 hover:text-zinc-900"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}

function GalleryModal({
  images,
  activeIndex,
  onClose,
  onSelect,
}: {
  images: string[];
  activeIndex: number;
  onClose: () => void;
  onSelect: (idx: number) => void;
}) {
  const [current, setCurrent] = useState(activeIndex);

  useEffect(() => {
    setCurrent(activeIndex);
  }, [activeIndex]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />
      <div className="relative z-10 flex flex-col items-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 rounded-full bg-white/80 px-3 py-1 text-black text-lg font-bold hover:bg-white"
        >
          ✕
        </button>

        <img
          src={images[current]}
          className="max-h-[95vh] max-w-[95vw] object-contain rounded-[40px]"
        />

        {images.length > 1 && (
          <div className="mt-4 flex gap-2 overflow-x-auto">
            {images.map((img, idx) => (
              <button
                key={idx}
                className={`w-16 h-16 border rounded-md overflow-hidden ${
                  idx === current ? "border-white" : "border-zinc-500"
                }`}
                onClick={() => {
                  setCurrent(idx);
                  onSelect(idx);
                }}
              >
                <img src={img} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
