"use client";

import React, { useEffect, useState } from "react";
import { ProductApi } from "@/app/api/product/productApi";
import ProductCard from "../ProductCard/ProductCard";
import { ResponseProduct } from "@/app/api/product/interface/response-product";

type ProductsListProps = {
  brandId?: number;
  categoryId?: number;
  descriptionCategoryId?: number;
  typeId?: number;
  limit?: number;
  offset?: number;
};

interface ProductFilters {
  brandId?: number;
  categoryId?: number;
  descriptionCategoryId?: number;
  typeId?: number;
  limit: number;
  offset: number;
}

export const ProductsList: React.FC<ProductsListProps> = ({
  brandId,
  categoryId,
  descriptionCategoryId,
  typeId,
  limit = 8,
  offset = 0,
}) => {
  const [products, setProducts] = useState<ResponseProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

useEffect(() => {
  const fetchProducts = async () => {
    setLoading(true);
    setError(null);

    try {
      const filters: ProductFilters = {
        limit,
        offset,
      };

      if (brandId) filters.brandId = brandId;
      if (categoryId) filters.categoryId = categoryId;
      if (descriptionCategoryId)
        filters.descriptionCategoryId = descriptionCategoryId;
      if (typeId) filters.typeId = typeId;

      const response = await ProductApi.searchFilteredProducts(filters);
      setProducts(response.items ?? []);
    } catch (e) {
      console.error(e);
      setError("Не удалось загрузить товары");
    } finally {
      setLoading(false);
    }
  };

  fetchProducts();
}, [brandId, categoryId, descriptionCategoryId, typeId, limit, offset]);
  if (loading) return <p className="text-center py-10">Загрузка товаров...</p>;
  if (error) return <p className="text-center py-10 text-red-500">{error}</p>;

  return (
    <section
      className="related-products py-6"
      style={{ paddingLeft: "5.5vw", paddingRight: "5.5vw" }}
    >
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">
        Похожие товары
      </h2>
      {products.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-center py-10 text-gray-500">Товары не найдены</p>
      )}
    </section>
  );
};

export default ProductsList;
