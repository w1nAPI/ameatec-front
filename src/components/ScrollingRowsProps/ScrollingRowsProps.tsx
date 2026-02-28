 
import ScrollingRowsClient from "./ScrollingRowsClient";
import { VipBrandApi } from "@/app/api/vipBrand/VipBrandApi";
import type { ResponseVipBrandAll } from "@/app/api/vipBrand/interface/response-vip-brand-all.interface";

export const revalidate = 86400;

const ScrollingRows = async () => {
  let brands: ResponseVipBrandAll[] = [];
  try {
    const data = await VipBrandApi.getAll();
    brands = Array.isArray(data) ? data.filter((b) => b?.image) : [];
  } catch {
    brands = [];
  }

  return <ScrollingRowsClient brands={brands} />;
};

export default ScrollingRows;
