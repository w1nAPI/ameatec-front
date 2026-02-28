"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ResponseCategoryTypes } from "@/app/api/category-types/interface/response-category-types.interface";
import { Button } from "../UI/Button";
import { CategoryTypeCreateForm } from "./category-type-create-form";
import { CategoryTypeList } from "./category-type-list";
import { CategoryTypesApi } from "@/app/api/category-types/categoryTypesApi";
import { CategoryTypeUpdateForm } from "./category-type-update-form";
import { AdminSectionProps } from "../interface/AdminSectionProps.interface";
import { Role } from "../enum/Role.enum";

export function CategoryTypeSection({ userRole }: AdminSectionProps) {
  const kingAdmin = [Role.MODERATOR, Role.HOLDER].includes(userRole);
  const allAdmin = [Role.MODERATOR, Role.HOLDER, Role.EDITOR].includes(
    userRole,
  );

  const [categories, setCategories] = useState<ResponseCategoryTypes[]>([]);
  const [selected, setSelected] = useState<ResponseCategoryTypes | null>(null);
  const [loading, setLoading] = useState(false);

  const updateRef = useRef<HTMLDivElement>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const items = await CategoryTypesApi.getAll();
      setCategories(items);
    } catch (e) {
      console.error("Ошибка загрузки типов категорий", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);
  useEffect(() => {
    if (selected && updateRef.current) {
      updateRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [selected]);

  return (
    <div className="flex flex-col gap-6">
      {allAdmin && <CategoryTypeCreateForm onCreated={refresh} />}

      {kingAdmin && (
        <>
          <CategoryTypeList
            categories={categories}
            onSelect={setSelected}
            refresh={refresh}
            loading={loading}
          />
          {selected && (
            <div ref={updateRef}>
              <CategoryTypeUpdateForm
                category={selected}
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
