export const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
export const IMAGE_URL = process.env.NEXT_PUBLIC_IMAGE_URL;

const ADMIN_URL = `${BASE_URL}/admin`;
const BRAND_URL = `${BASE_URL}/brand`;
const PRODUCT_URL = `${BASE_URL}/product`;
const DESCRIPTION_CATEGORY_URL = `${BASE_URL}/description-category`;
const CATEGORY_TYPES_URL = `${BASE_URL}/category-types`;
const CATEGORY_URL = `${BASE_URL}/category`;
const CERTIFICATE_URL = `${BASE_URL}/certificates`;
const VIP_BRAND_URL = `${BASE_URL}/vip-brand`;
const STORED_FILE_URL = `${BASE_URL}/stored-file`;
const BLOG_URL = `${BASE_URL}/blog`;
const CONTENT_BLOCK_URL = `${BASE_URL}/content-blocks`;
const OZON_URL = `${BASE_URL}/ozon`;

export const imageEndpoints = {
  product: (nameImage: string) => `${IMAGE_URL}/${nameImage}`,
  brand: (nameImage: string) => `${IMAGE_URL}/${nameImage}`,
  vipBrand: (nameImage: string) => `${IMAGE_URL}/${nameImage}`,
  blog: (nameImage: string) => `${IMAGE_URL}/${nameImage}`,
  certificate: (nameImage: string) => `${IMAGE_URL}/${nameImage}`,
  contentBlock: (nameImage: string) => `${IMAGE_URL}/${nameImage}`,
  category: (nameImage: string) => `${IMAGE_URL}/${nameImage}`,
  storedFile: (nameImage: string) => `${IMAGE_URL}/${nameImage}`,
};

export const adminEndpoints = {
  register: `${ADMIN_URL}`,
  login: `${ADMIN_URL}/login`,
  validate: `${ADMIN_URL}/validate`,
  logout: `${ADMIN_URL}/sessions`,
  getAll: `${ADMIN_URL}`,
  update: (id: string) => `${ADMIN_URL}/${id}`,
  delete: (id: string) => `${ADMIN_URL}/${id}`,
  updateHolder: (id: number | string) => `${ADMIN_URL}/holder/${id}`,
  sessionsAll: `${ADMIN_URL}/sessions`,
  sessionsByAdmin: (adminId: string) => `${ADMIN_URL}/sessions/${adminId}`,
  revokeSession: (tokenId: string) => `${ADMIN_URL}/sessions/${tokenId}`,
  revokeAllSessions: (adminId: string) =>
    `${ADMIN_URL}/sessions/all/${adminId}`,
};

export const productEndpoints = {
  create: `${PRODUCT_URL}`,
  getAll: (offset = 0, limit = 20) =>
    `${PRODUCT_URL}?offset=${offset}&limit=${limit}`,
  getById: (id: number | string) => `${PRODUCT_URL}/${id}`,
  update: (id: number | string) => `${PRODUCT_URL}/${id}`,
  delete: (id: number | string) => `${PRODUCT_URL}/${id}`,

  filter: `${PRODUCT_URL}/filter`,
  search: `${PRODUCT_URL}/search`,
  unlinked: `${PRODUCT_URL}/unlinked`,
  searchMissingRelations: `${PRODUCT_URL}/searchMissingRelations`,
  filteredOptions: `${PRODUCT_URL}/filtered-options`,
  filteredOptionsFull: `${PRODUCT_URL}/getFilteredOptionsForProductsFull`,
};

export const brandEndpoints = {
  create: `${BRAND_URL}`,
  getAll: (offset = 0, limit = 12) =>
    `${BRAND_URL}?offset=${offset}&limit=${limit}`,
  getById: (id: number | string) => `${BRAND_URL}/${id}`,
  update: (id: number | string) => `${BRAND_URL}/${id}`,
  delete: (id: number | string) => `${BRAND_URL}/${id}`,
  findAllForEditing: () => `${BRAND_URL}/editing`,
  getByName: (name: string) => `${BRAND_URL}/name/${name}`,
  getCategories: (brandId: number | string) =>
    `${BRAND_URL}/categories?brandId=${brandId}`,
  getProducts: (brandId: number | string, limit = 12, offset = 0) =>
    `${BRAND_URL}/products?brandId=${brandId}&limit=${limit}&offset=${offset}`,
};

export const descriptionCategoryEndpoints = {
  create: `${DESCRIPTION_CATEGORY_URL}`,
  getAll: `${DESCRIPTION_CATEGORY_URL}`,
  getById: (id: number | string) => `${DESCRIPTION_CATEGORY_URL}/${id}`,
  getByOzonId: (descriptionCategoryId: number | string) =>
    `${DESCRIPTION_CATEGORY_URL}/by-ozon-id/${descriptionCategoryId}`,
  update: (id: number | string) => `${DESCRIPTION_CATEGORY_URL}/${id}`,
  delete: (id: number | string) => `${DESCRIPTION_CATEGORY_URL}/${id}`,
  filter: `${DESCRIPTION_CATEGORY_URL}/filter`,
  getAllWithoutCategory: `${DESCRIPTION_CATEGORY_URL}/without-category`,
};

export const categoryTypesEndpoints = {
  create: `${CATEGORY_TYPES_URL}`,
  getAll: `${CATEGORY_TYPES_URL}`,
  getById: (id: number | string) => `${CATEGORY_TYPES_URL}/${id}`,
  update: (id: number | string) => `${CATEGORY_TYPES_URL}/${id}`,
  delete: (id: number | string) => `${CATEGORY_TYPES_URL}/${id}`,
  unlinked: `${CATEGORY_TYPES_URL}/unlinked`,
  byIds: `${CATEGORY_TYPES_URL}/by-ids`,
};

export const categoryEndpoints = {
  create: `${CATEGORY_URL}`,
  getAll: `${CATEGORY_URL}`,
  getById: (id: number | string) => `${CATEGORY_URL}/${id}`,
  update: (id: number | string) => `${CATEGORY_URL}/${id}`,
  delete: (id: number | string) => `${CATEGORY_URL}/${id}`,
  filter: (id: number | string) => `${CATEGORY_URL}/filter/${id}`,
};

export const certificateEndpoints = {
  create: `${CERTIFICATE_URL}`,
  getAll: `${CERTIFICATE_URL}`,
  getById: (id: number | string) => `${CERTIFICATE_URL}/${id}`,
  update: (id: number | string) => `${CERTIFICATE_URL}/${id}`,
  delete: (id: number | string) => `${CERTIFICATE_URL}/${id}`,
};

export const vipBrandEndpoints = {
  create: `${VIP_BRAND_URL}`,
  getAll: () => `${VIP_BRAND_URL} `,
  getById: (id: number | string) => `${VIP_BRAND_URL}/${id}`,
  update: (id: number | string) => `${VIP_BRAND_URL}/${id}`,
  delete: (id: number | string) => `${VIP_BRAND_URL}/${id}`,
};

export const storedFileEndpoints = {
  getAll: `${STORED_FILE_URL}/all`,
  getById: (id: number | string) => `${STORED_FILE_URL}/${id}`,
  switchById: (id: number | string) => `${STORED_FILE_URL}/switch/${id}`,
  switchAll: `${STORED_FILE_URL}`,
};

export const blogEndpoints = {
  create: `${BLOG_URL}`,
  getAll: (offset = 0, limit = 12) =>
    `${BLOG_URL}?offset=${offset}&limit=${limit}`,
  getById: (id: number | string) => `${BLOG_URL}/${id}`,
  update: (id: number | string) => `${BLOG_URL}/${id}`,
  delete: (id: number | string) => `${BLOG_URL}/${id}`,
};

export const contentBlockEndpoints = {
  getByCategoryId: (id: number | string) =>
    `${CONTENT_BLOCK_URL}/category/${id}`,
  create: `${CONTENT_BLOCK_URL}`,
  getAll: `${CONTENT_BLOCK_URL}`,
  getById: (id: number | string) => `${CONTENT_BLOCK_URL}/${id}`,
  update: (id: number | string) => `${CONTENT_BLOCK_URL}/${id}`,
  delete: (id: number | string) => `${CONTENT_BLOCK_URL}/${id}`,
  getAllWithoutCategory: `${CONTENT_BLOCK_URL}/without-category`,
};

export const ozonEndpoints = {
  getAll: `${OZON_URL}`,
  updatePrices: `${OZON_URL}/price`,
  toggleCron: `${OZON_URL}/toggle-cron`,
  cronStatus: `${OZON_URL}/cron-status`,
};
