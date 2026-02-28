import React from "react";
import IndustrialSolutionsClient from "./IndustrialSolutions.client";
import { CategoryApi } from "@/app/api/category/categoryApi";
import { ResponseCategory } from "@/app/api/category/interface/response-category.interface";

export const revalidate = 86400;

interface CategoryItem {
  id: number;
  name: string;
  image?: string;
  category?: string;
}

const IndustrialSolutions = async () => {
  let categories: CategoryItem[] = [];

  try {
    const data: ResponseCategory[] = await CategoryApi.getAll();

    categories = data.map((item) => ({
      id: item.id,
      name: item.name,
      image: item.image,
      category: undefined,
    }));
  } catch (err) {
    console.error("Ошибка загрузки категорий (server):", err);
    categories = [];
  }

  return <IndustrialSolutionsClient categories={categories} />;
};

export default IndustrialSolutions;
