export interface StoredFile {
  id: number;

  filePrimaryImageName: string[];
  primaryImage: string[];

  fileImagesName: string[];
  images: string[];

  createdAt: Date;
  updatedAt: Date;

  productId: number;
}
