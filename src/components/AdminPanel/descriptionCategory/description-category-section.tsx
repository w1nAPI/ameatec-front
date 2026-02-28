"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "../UI/Button";
import { DescriptionCategoryApi } from "@/app/api/description-category/DescriptionCategoryApi";
import { FullResponseDescriptionCategory } from "@/app/api/description-category/interface/full-response-description-category.interface";
import { DescriptionCategoryCreateForm } from "./description-category-create-form";
import { DescriptionCategoryList } from "./description-category-list";
import { DescriptionCategoryUpdateForm } from "./description-category-update-form";
import { CategoryApi } from "@/app/api/category/categoryApi";
import { CategoryTypesApi } from "@/app/api/category-types/categoryTypesApi";
import { ResponseCategory } from "@/app/api/category/interface/response-category.interface";
import { ResponseCategoryTypes } from "@/app/api/category-types/interface/response-category-types.interface";
import { CategoryType } from "@/app/api/category/enum/category-type.enum";
import { AdminSectionProps } from "../interface/AdminSectionProps.interface";
import { Role } from "../enum/Role.enum";

export function DescriptionCategorySection({ userRole }: AdminSectionProps) {
  const kingAdmin = [Role.MODERATOR, Role.HOLDER].includes(userRole);
  const allAdmin = [Role.MODERATOR, Role.HOLDER, Role.EDITOR].includes(
    userRole,
  );

  const [items, setItems] = useState<FullResponseDescriptionCategory[]>([]);
  const [selected, setSelected] =
    useState<FullResponseDescriptionCategory | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const [categories, setCategories] = useState<ResponseCategory[]>([]);
  const [unlinkedTypes, setUnlinkedTypes] = useState<ResponseCategoryTypes[]>(
    [],
  );

  const updateFormRef = useRef<HTMLDivElement>(null);

  const refresh = useCallback(async (): Promise<void> => {
    setLoading(true);
    try {
      const data = await DescriptionCategoryApi.getAll();
      setItems(data);
    } catch (error: unknown) {
      console.error("Ошибка загрузки description categories", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadMeta = useCallback(async (): Promise<void> => {
    try {
      const [cats, types] = await Promise.all([
        CategoryApi.getAll(),
        CategoryTypesApi.getUnlinked(),
      ]);
      setCategories(cats.filter((c) => c.type === CategoryType.SHOP));
      setUnlinkedTypes(types);
    } catch (err) {
      console.error("Ошибка загрузки meta (categories/types)", err);
    }
  }, []);

  useEffect(() => {
    refresh();
    loadMeta();
  }, [refresh, loadMeta]);

  const handleAfterMutate = useCallback(
    async (close = false) => {
      if (close) setSelected(null);
      await refresh();
      await loadMeta();
    },
    [refresh, loadMeta],
  );

  return (
    <div className="flex flex-col gap-6">
      {allAdmin && (
        <DescriptionCategoryCreateForm
          onCreated={() => handleAfterMutate(false)}
          categories={categories}
          unlinkedTypes={unlinkedTypes}
        />
      )}
      {kingAdmin && (
        <>
          <DescriptionCategoryList
            items={items}
            onSelect={(item) => {
              setSelected(item);
              setTimeout(() => {
                updateFormRef.current?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }, 50);
            }}
            refresh={refresh}
            loading={loading}
          />

          {selected && (
            <div ref={updateFormRef}>
              <DescriptionCategoryUpdateForm
                item={selected}
                onUpdated={() => handleAfterMutate(false)}
                onDeleted={() => {
                  setSelected(null);
                  handleAfterMutate(false);
                }}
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
