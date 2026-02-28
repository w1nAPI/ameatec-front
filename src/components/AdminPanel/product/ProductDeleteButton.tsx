"use client";

import { ProductApi } from "@/app/api/product/productApi";
import { Button } from "../UI/Button";

export function ProductDeleteButton({
  productId,
  onDeleted,
}: {
  productId: number;
  onDeleted: () => void;
}) {
  const remove = async () => {
    if (!confirm("Удалить продукт?")) return;
    await ProductApi.delete(productId);
    onDeleted();
  };

  return (
    <Button variant="outline" onClick={remove}>
      Удалить продукт
    </Button>
  );
}
