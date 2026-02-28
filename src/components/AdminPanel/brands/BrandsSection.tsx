"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { BrandList } from "./BrandList";
import { BrandCreateForm } from "./BrandCreateForm";
import { BrandUpdateForm } from "./BrandUpdateForm";
import { BrandApi } from "@/app/api/brand/brandApi";
import { Button } from "../UI/Button";
import { ResponseBrandAll } from "@/app/api/brand/interface/response-brand-all.interface";
import { AdminSectionProps } from "../interface/AdminSectionProps.interface";
import { Role } from "../enum/Role.enum";
import { ResponseBrandPrisma } from "@/app/api/brand/interface/response-brand-prisma.interface";

export function BrandSection({ userRole }: AdminSectionProps) {
  const kingAdmin = [Role.MODERATOR, Role.HOLDER].includes(userRole);
  const allAdmin = [Role.MODERATOR, Role.HOLDER, Role.EDITOR].includes(
    userRole,
  );

  const [brands, setBrands] = useState<ResponseBrandPrisma[]>([]);
  const [selected, setSelected] = useState<ResponseBrandAll | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const updateRef = useRef<HTMLDivElement | null>(null);
  const refresh = useCallback(async (): Promise<void> => {
    setLoading(true);
    try {
      const res: ResponseBrandPrisma[] = await BrandApi.findAllForEditing();

      const items: ResponseBrandPrisma[] = res;

      setBrands(items);
    } catch (error: unknown) {
      console.error("Ошибка загрузки брендов", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleMutated = async (closeForm: boolean = false): Promise<void> => {
    if (closeForm) setSelected(null);
    await refresh();
  };

  const handleSelect = (brand: ResponseBrandAll) => {
    setSelected(brand);

    setTimeout(() => {
      updateRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  return (
    <div className="flex flex-col gap-6">
      {allAdmin && <BrandCreateForm onCreated={() => handleMutated(false)} />}
      {kingAdmin && (
        <>
          <BrandList
            brands={brands}
            onSelect={handleSelect}
            refresh={refresh}
            loading={loading}
          />
          {selected && (
            <div ref={updateRef}>
              <BrandUpdateForm
                brand={selected}
                onUpdated={refresh}
                onDeleted={() => setSelected(null)}
              />
              <div className="flex justify-end mt-2">
                <Button onClick={() => setSelected(null)} variant="outline">
                  Закрыть редактирование
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
