"use client";

import { useState, useRef } from "react";
import { ProductList } from "./ProductList";
import { ProductCreateForm } from "./ProductCreateForm";
import { ProductUpdateForm } from "./ProductUpdateForm";
import { Button } from "../UI/Button";
import { Role } from "../enum/Role.enum";
import { AdminSectionProps } from "../interface/AdminSectionProps.interface"; 
import { ResponseProduct } from '@/app/api/product/interface/response-product';
export function ProductsSection({ userRole }: AdminSectionProps) {
  const kingAdmin = [Role.MODERATOR, Role.HOLDER].includes(userRole);
  const allAdmin = [Role.MODERATOR, Role.HOLDER, Role.EDITOR].includes(
    userRole,
  );

  const [selected, setSelected] = useState<ResponseProduct | null>(null);
  const [reload, setReload] = useState(0);

  const updateRef = useRef<HTMLDivElement | null>(null);

const handleSelect = (product: ResponseProduct) => {
  setSelected(product);
  setTimeout(() => {
    updateRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 50);
};

  return (
    <div className="flex flex-col gap-6">
      {allAdmin && (
        <ProductCreateForm onCreated={() => setReload((v) => v + 1)} />
      )}
      {kingAdmin && (
        <>
          <ProductList key={reload} onSelect={handleSelect} />
          {selected && (
            <div ref={updateRef}>
              <ProductUpdateForm
                product={selected}
                onUpdated={() => setReload((v) => v + 1)}
                onClose={() => setSelected(null)}
              />
              <div className="flex justify-end mt-2">
                <Button
                  type="button"
                  onClick={() => setSelected(null)}
                  variant="outline"
                >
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
