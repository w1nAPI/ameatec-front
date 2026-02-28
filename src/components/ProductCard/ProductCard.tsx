"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { imageEndpoints } from "@/app/api/config";
import type { Props } from "./types/types";
import Link from "next/link";
import { ResponseProduct } from "@/app/api/product/interface/response-product";

const SWITCH_MS = 5000;
const FADE_MS = 320;

const Badge: React.FC<{
  label: string;
  value: string;
  className?: string;
}> = ({ label, value, className = "" }) => {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs text-zinc-700 select-none shrink min-w-0 ${className}`}
      title={`${label} ${value}`}
      aria-label={`${label} ${value}`}
    >
      <span className="font-semibold text-zinc-900 whitespace-nowrap">
        {label}
      </span>
      <span className="text-ellipsis overflow-hidden whitespace-nowrap truncate max-w-[8rem] sm:max-w-[10rem]">
        {value}
      </span>
    </span>
  );
};

export const ProductCard: React.FC<Props> = ({ product, className }) => {
  const primaryImage = useMemo(
    () =>
      Array.isArray(product.primaryImage)
        ? (product.primaryImage.filter(Boolean) as string[])
        : [],
    [product.primaryImage],
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [isLoaded, setIsLoaded] = useState(true);

  const intervalRef = useRef<number | null>(null);
  const fadeTimeoutRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (fadeTimeoutRef.current) {
      window.clearTimeout(fadeTimeoutRef.current);
      fadeTimeoutRef.current = null;
    }
  };

  useEffect(() => {
    setCurrentIndex(0);
    setPrevIndex(null);
    setIsLoaded(true);
    clearTimers();

    return () => clearTimers();
  }, [product.id, primaryImage.length]);

  useEffect(() => {
    if (primaryImage.length <= 1) return;

    intervalRef.current = window.setInterval(() => {
      setPrevIndex(currentIndex);
      setCurrentIndex((prev) => (prev + 1) % primaryImage.length);
      setIsLoaded(false);

      fadeTimeoutRef.current = window.setTimeout(() => {
        setPrevIndex(null);
      }, FADE_MS);
    }, SWITCH_MS);

    return () => clearTimers();
  }, [primaryImage.length, currentIndex]);

  const isAbsoluteUrl = (s?: string | null) =>
    typeof s === "string" && /^https?:\/\//i.test(s);

  const getprimaryImagerc = (imagePath?: string) => {
    const image =
      imagePath ??
      (Array.isArray(product.primaryImage)
        ? product.primaryImage[0]
        : undefined);

    if (!image) return "/placeholder.png";
    if (isAbsoluteUrl(image)) return image;

    return imageEndpoints.product(image);
  };

  const getBrandprimaryImagerc = (brandImage?: string | null) => {
    if (!brandImage) return "/placeholder.png";
    if (isAbsoluteUrl(brandImage)) return brandImage;

    return imageEndpoints.brand(brandImage);
  };

  const currentImage = primaryImage[currentIndex];
  const prevImage = prevIndex !== null ? primaryImage[prevIndex] : undefined;

  const plainDescription = useMemo(() => {
    const raw = product.description ?? "";
    return raw
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }, [product.description]);

  const price = (product as ResponseProduct & { price?: number }).price;
  const oldPrice = (product as ResponseProduct & { oldPrice?: number })
    .oldPrice;

  const categoryNames = Array.isArray(product.descriptionCategory?.category)
    ? product.descriptionCategory.category.map((c) => c.name).filter(Boolean)
    : [];

  const categoryLabel = categoryNames.length ? categoryNames.join(", ") : "";
  const subCategoryLabel = product.descriptionCategory?.name ?? "";
  const typeLabel = product.typeName ?? "";

  return (
    <Link href={`/product/${product.id}`}>
      <div
        className={`w-full flex flex-col bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${className ?? ""}`}
      >
        <div className="relative h-[190px] sm:h-[230px] md:h-[280px] overflow-hidden bg-gray-100 flex items-center justify-center">
          <img
            src={getprimaryImagerc(currentImage)}
            className="absolute inset-0 w-full h-full object-cover blur-xl scale-110"
            alt=""
            loading="lazy"
            onError={(e) =>
              ((e.currentTarget as HTMLImageElement).src = "/placeholder.png")
            }
          />
          {prevImage && (
            <img
              src={getprimaryImagerc(prevImage)}
              className="absolute inset-0 w-full h-full object-contain"
              style={{
                opacity: 1,
                transition: `opacity ${FADE_MS}ms ease`,
              }}
              alt=""
              loading="lazy"
            />
          )}
          <img
            src={getprimaryImagerc(currentImage)}
            className="relative w-full h-full object-contain group-hover:scale-105 transition-transform"
            style={{
              opacity: isLoaded ? 1 : 0,
              transition: `opacity ${FADE_MS}ms ease, transform 700ms ease`,
            }}
            alt={product.name}
            loading="lazy"
            onLoad={() => setIsLoaded(true)}
            onError={(e) =>
              ((e.currentTarget as HTMLImageElement).src = "/placeholder.png")
            }
          />
        </div>
        <div className="p-4 sm:p-5 flex flex-col flex-1 min-w-0">
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-semibold line-clamp-2 break-words min-w-0">
              {product.name}
            </h3>
            {product.brand?.name && (
              <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 min-w-0">
                <span className="h-5 w-5 overflow-hidden rounded-full border border-zinc-200 bg-white flex items-center justify-center flex-shrink-0">
                  <img
                    src={getBrandprimaryImagerc(product.brand.image)}
                    alt={product.brand.name}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </span>
                <span className="text-xs font-medium text-zinc-800 truncate max-w-[6rem] sm:max-w-[8rem]">
                  {product.brand.name}
                </span>
              </div>
            )}

            <div className="mt-3 flex flex-wrap gap-2 min-w-0 w-full">
              {categoryLabel && (
                <Badge label="Категория:" value={categoryLabel} />
              )}
              {subCategoryLabel && (
                <Badge label="Подкатегория:" value={subCategoryLabel} />
              )}
              {typeLabel && <Badge label="Тип:" value={typeLabel} />}
            </div>

            <p className="text-sm text-gray-600 mt-3 line-clamp-3 break-words min-w-0">
              {plainDescription}
            </p>

            {typeof price === "number" && (
              <div className="mt-3 flex items-center gap-3">
                {typeof oldPrice === "number" && oldPrice > price ? (
                  <>
                    <span className="text-gray-400 line-through">
                      {oldPrice} ₽
                    </span>
                    <span className="text-lg font-semibold text-black">
                      {price} ₽
                    </span>
                  </>
                ) : (
                  <span className="text-lg font-semibold text-black">
                    {price} ₽
                  </span>
                )}
              </div>
            )}
          </div>

          <button
            className="mt-auto w-full py-2 rounded-xl bg-black text-white font-medium transition hover:bg-gray-800 active:scale-95"
            type="button"
          >
            Подробнее
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
