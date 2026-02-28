"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { CategoryApi } from "@/app/api/category/categoryApi";
import { DescriptionCategoryApi } from "@/app/api/description-category/DescriptionCategoryApi";
import { ResponseCategory } from "@/app/api/category/interface/response-category.interface";
import { Button } from "../UI/Button";
import { CategoryCreateForm, SelectItem } from "./CategoryCreateForm";
import { CategoryList } from "./CategoryList";
import { CategoryUpdateForm } from "./CategoryUpdateForm";
import { Role } from "../enum/Role.enum";
import { AdminSectionProps } from "../interface/AdminSectionProps.interface";

export function CategorySection({ userRole }: AdminSectionProps) {
  const kingAdmin = [Role.MODERATOR, Role.HOLDER].includes(userRole);
  const allAdmin = [Role.MODERATOR, Role.HOLDER, Role.EDITOR].includes(
    userRole,
  );

  const [items, setItems] = useState<ResponseCategory[]>([]);
  const [selected, setSelected] = useState<ResponseCategory | null>(null);
  const [descriptionCategories, setDescriptionCategories] = useState<
    SelectItem[]
  >([]);
  const [loading, setLoading] = useState(false);

  const updateFormRef = useRef<HTMLDivElement | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const data = await CategoryApi.getAll();
      setItems(data);
    } catch (e) {
      console.error("Ошибка загрузки категорий", e);
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshDescriptionCategories = useCallback(async () => {
    try {
      const data = await DescriptionCategoryApi.getAllWithoutCategory();
      setDescriptionCategories(data.map((x) => ({ id: x.id, name: x.name })));
    } catch (e) {
      console.error("Не удалось загрузить Description Categories", e);
    }
  }, []);

  useEffect(() => {
    refresh();
    refreshDescriptionCategories();
  }, [refresh, refreshDescriptionCategories]);

  return (
    <div className="flex flex-col gap-6">
      {allAdmin && (
        <CategoryCreateForm
          onCreated={async () => {
            await refresh();
            await refreshDescriptionCategories();
          }}
          descriptionCategories={descriptionCategories}
        />
      )}
      {kingAdmin && (
        <>
          <CategoryList
            items={items}
            onSelect={(item) => {
              setSelected((prev) => (prev?.id === item.id ? null : item));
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
              <CategoryUpdateForm
                category={selected}
                onUpdated={async () => {
                  await refresh();
                  await refreshDescriptionCategories();
                }}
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
