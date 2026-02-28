"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandApi } from "@/app/api/brand/brandApi";
import { imageEndpoints } from "@/app/api/config";
import { BrandProducts } from "@/components/BrandProducts/BrandProducts";
import { Brand } from "../type/brand.type";
import styles from "./BrandInfoPage.module.css";

export default function BrandInfoPage() {
  const params = useParams();
  const rawId = params?.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;
  const [brand, setBrand] = useState<Brand | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let mounted = true;

    const load = async () => {
      try {
        setLoading(true);
        const data = await BrandApi.getById(id);
        if (!mounted) return;
        setBrand(data);
      } catch (err) {
        console.error(err);
        if (!mounted) return;
        setError("Не удалось загрузить данные бренда");
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, [id]);

  const placeholder = "/placeholder.png";

  return (
    <main className="min-h-screen bg-white text-gray-800">
      <section
        className={styles.headerSection}
        style={{ backgroundColor: brand?.color ?? "#f3f3f3" }}
        aria-hidden
      >
        <div
          className={styles.sloganBox}
          role="region"
          aria-label="Слоган бренда"
        >
          {loading ? (
            <div className="h-10 md:h-12 animate-pulse bg-gray-200 rounded mx-auto w-3/4" />
          ) : brand?.slogan ? (
            <h2 className="text-center text-lg md:text-2xl font-semibold leading-tight">
              {brand.slogan}
            </h2>
          ) : (
            <h2 className="text-center text-lg md:text-2xl font-semibold leading-tight text-gray-500">
              Слоган отсутствует
            </h2>
          )}
        </div>
      </section>

      <section className="pt-16 md:pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="bg-transparent">
            <div className={styles.brandInfoContainer}>
              <div className={styles.logoWrapper}>
                {loading ? (
                  <div
                    className={`${styles.logoPlaceholder} w-20 h-20 md:w-24 md:h-24 animate-pulse bg-gray-200 rounded-full`}
                  />
                ) : brand?.image ? (
                  <img
                    src={imageEndpoints.brand(brand.image)}
                    alt={brand.name + " logo"}
                    className="w-full h-full object-contain"
                    onError={(e) => (e.currentTarget.src = placeholder)}
                  />
                ) : (
                  <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-100 rounded-full" />
                )}
              </div>
              <div className={styles.textBlock}>
                {loading ? (
                  <>
                    <div className="h-6 md:h-8 w-3/4 bg-gray-200 animate-pulse mb-2 rounded" />
                    <div className="h-10 md:h-12 w-full bg-gray-200 animate-pulse mb-2 rounded" />
                    <div className="h-4 md:h-6 w-1/2 bg-gray-200 animate-pulse rounded" />
                  </>
                ) : brand ? (
                  <>
                    <h1 className={styles.brandName}>{brand.name}</h1>
                    <p className={styles.brandDescription}>
                      {brand.description ?? "Описание бренда отсутствует."}
                    </p>
                  </>
                ) : error ? (
                  <div className="text-red-600">{error}</div>
                ) : null}
              </div>
            </div>

            <div
              className={styles.decorativeLine}
              style={{ opacity: loading ? 0 : 1 }}
            />
          </div>
        </div>

        {brand && <BrandProducts brandId={Number(brand.id)} />}
      </section>
    </main>
  );
}
