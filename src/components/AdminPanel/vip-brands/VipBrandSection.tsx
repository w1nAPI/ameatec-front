"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "../UI/Button";
import { VipBrandCreateForm } from "./VipBrandCreateForm";
import { VipBrandList } from "./VipBrandList";
import { VipBrandUpdateForm } from "./VipBrandUpdateForm";
import { ResponseVipBrandAll } from "@/app/api/vipBrand/interface/response-vip-brand-all.interface";
import { VipBrandApi } from "@/app/api/vipBrand/VipBrandApi";
import { AdminSectionProps } from "../interface/AdminSectionProps.interface";
import { Role } from "../enum/Role.enum";

export function VipBrandSection({ userRole }: AdminSectionProps) {
  const kingAdmin = [Role.HOLDER, Role.MODERATOR].includes(userRole);

  const [brands, setBrands] = useState<ResponseVipBrandAll[]>([]);
  const [selected, setSelected] = useState<ResponseVipBrandAll | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const refresh = useCallback(async (): Promise<void> => {
    setLoading(true);
    try {
      const items = await VipBrandApi.getAll();
      setBrands(items);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <div className="flex flex-col gap-6">
      {kingAdmin && (
        <>
          <VipBrandCreateForm onCreated={refresh} />
          <VipBrandList
            brands={brands}
            onSelect={(b) => setSelected(b)}
            refresh={refresh}
            loading={loading}
          />
          {selected && (
            <div>
              <VipBrandUpdateForm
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
