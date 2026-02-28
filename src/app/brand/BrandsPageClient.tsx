"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BrandApi } from "@/app/api/brand/brandApi";
import { imageEndpoints } from "@/app/api/config";
import styles from "./BrandsPage.module.css";
import { Brands } from "./type/brand.type";

export default function BrandsPageClient({
  initialBrands,
  total,
}: {
  initialBrands: Brands[];
  total: number;
}) {
  const [brands, setBrands] = useState<Brands[]>(initialBrands);
  const [offset, setOffset] = useState(initialBrands.length);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialBrands.length < total);

  const loadBrands = async () => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);
    try {
      const res = await BrandApi.getAll(offset, 15);

      const newItems: Brands[] = res.items
        .filter((item) => !brands.some((b) => b.id === item.id))
        .map((item) => ({
          id: item.id,
          name: item.name,
          image: item.image ?? null,
          slogan: item.slogan,
          color: item.color ?? "#f3f3f3",
        }));

      setBrands((prev) => [...prev, ...newItems]);
      setOffset((prev) => prev + res.items.length);
      setHasMore(offset + res.items.length < res.total);
    } catch (e) {
      console.error("Ошибка загрузки брендов:", e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`p-4 md:p-8 ${styles.container}`}>
      <div className={styles.brandGrid}>
        {brands.map((brand) => (
          <BrandCard key={brand.id} brand={brand} />
        ))}
      </div>

      {hasMore && (
        <div className="text-center mt-6">
          <button
            className="px-4 py-2 bg-[#1787E7] text-white rounded hover:bg-blue-600 transition-colors disabled:opacity-50"
            onClick={loadBrands}
            disabled={isLoading}
          >
            {isLoading ? "Загрузка..." : "Загрузить ещё"}
          </button>
        </div>
      )}
    </div>
  );
}

function BrandCard({ brand }: { brand: Brands }) {
  const router = useRouter();
  const [hover, setHover] = useState(false);
  const [imgSrc, setImgSrc] = useState<string>("");

  useEffect(() => {
    setImgSrc(imageEndpoints.brand(brand.image));
  }, [brand.image]);

  const handleClick = () => {
    router.push(`/brand/${brand.id}`);
  };

  return (
    <div
      className={styles.brandCard}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={handleClick}
    >
      <img
        src={imgSrc || "/placeholder.png"}
        alt={brand.name}
        className={`${styles.brandImage} ${hover ? "opacity-0" : "opacity-100"}`}
        onError={(e) => (e.currentTarget.src = "/placeholder.png")}
      />

      <div
        className={styles.brandOverlay}
        style={{ backgroundColor: `${brand.color}CC`, opacity: hover ? 1 : 0 }}
      >
        <p className={styles.brandText}>{brand.slogan}</p>
      </div>
    </div>
  );
}
