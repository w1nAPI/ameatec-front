import BrandsPageClient from "./BrandsPageClient";
import { BrandApi } from "@/app/api/brand/brandApi";
import { Brands } from "./type/brand.type";

export const revalidate = 86400;

export default async function BrandsPageServer() {
  let initialBrands: Brands[] = [];
  let total = 0;

  try {
    const res = await BrandApi.getAll(0, 15);
    initialBrands = res.items;
    total = res.total;
  } catch (err) {
    initialBrands = [];
  }

  return <BrandsPageClient initialBrands={initialBrands} total={total} />;
}
