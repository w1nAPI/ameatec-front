"use client";

import { useEffect, useState } from "react";
import { Button } from "../UI/Button";
import { ProductApi } from "@/app/api/product/productApi";
import { imageEndpoints, IMAGE_URL } from "@/app/api/config";
import { StoredFileApi } from "@/app/api/stored-file/StoredFileApi";
import { ProductDeleteButton } from "./ProductDeleteButton";
import { ResponseProduct } from "@/app/api/product/interface/response-product";
type Option = { id: number; name: string };
type SelectValue = number | "";

const toSelectValue = (id: number | string | null | undefined): SelectValue => {
  const n = Number(id);
  return Number.isFinite(n) && n > 0 ? n : "";
};

const toSubmitId = (value: SelectValue): number =>
  typeof value === "number" && value > 0 ? value : 0;

export function ProductUpdateForm({
  product,
  onUpdated,
  onClose,
}: {
  product: ResponseProduct;
  onUpdated: () => void;
  onClose?: () => void;
}) {
  const [loading, setLoading] = useState(false);

  const placeholderImage = "/placeholder.png";
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [hasStock, setHasStock] = useState(true);

  const [useStoredFile, setUseStoredFile] = useState<boolean>(
    product?.useStoredFile ?? false,
  );
  const [brandId, setBrandId] = useState<SelectValue>(() =>
    toSelectValue(product?.brand?.id),
  );
  const [descriptionCategoryId, setDescriptionCategoryId] =
    useState<SelectValue>(() =>
      toSelectValue(product?.descriptionCategory?.id),
    );
  const [typeId, setTypeId] = useState<SelectValue>(() =>
    toSelectValue(product?.typeId),
  );
  const [brands, setBrands] = useState<Option[]>([]);
  const [descriptionCategories, setDescriptionCategories] = useState<Option[]>(
    [],
  );
  const [types, setTypes] = useState<Option[]>([]);
  const [primaryNew, setPrimaryNew] = useState<File[]>([]);
  const [primaryPreviews, setPrimaryPreviews] = useState<string[]>([]);
  const [primaryExisting, setPrimaryExisting] = useState<string[]>([]);
  const [replacePrimary, setReplacePrimary] = useState<Record<number, File>>(
    {},
  );
  const [galleryNew, setGalleryNew] = useState<File[]>([]);
  const [galleryPreviews, setGalleryPreviews] = useState<string[]>([]);
  const [galleryExisting, setGalleryExisting] = useState<string[]>([]);
  const [replaceGallery, setReplaceGallery] = useState<Record<number, File>>(
    {},
  );

  const keepSelectedOption = (
    all: Option[],
    prev: Option[],
    selected: SelectValue,
    fromProduct?: Option,
  ): Option[] => {
    if (typeof selected !== "number" || selected <= 0) return all;
    if (all.some((o) => o.id === selected)) return all;

    const fromPrev = prev.find((o) => o.id === selected);
    if (fromPrev) return [...all, fromPrev];
    if (fromProduct) return [...all, fromProduct];

    return [...all, { id: selected, name: `ID ${selected}` }];
  };

  const resetPendingImages = () => {
    setPrimaryNew([]);
    setGalleryNew([]);
    setReplacePrimary({});
    setReplaceGallery({});
    setPrimaryPreviews([]);
    setGalleryPreviews([]);
  };

  const getImageSrc = (src: string | undefined, replaceFile?: File) => {
    if (replaceFile) return URL.createObjectURL(replaceFile);
    if (!src) return placeholderImage;

    if (product.useStoredFile) return imageEndpoints.product(src);

    const storedPrimary = product.storedFile?.primaryImage?.[0];
    if (storedPrimary) return storedPrimary;

    if (typeof src === "string" && /^https?:\/\//.test(src)) return src;

    return `${IMAGE_URL}/${src}`;
  };

  useEffect(() => {
    if (!product) return;

    setName(product.name ?? "");
    setDescription(product.description ?? "");
    setPrice(product.price ?? "");
    setHasStock(product.hasStock ?? true);
    setUseStoredFile(product?.useStoredFile ?? false);

    setBrandId(toSelectValue(product.brand?.id));
    setDescriptionCategoryId(toSelectValue(product.descriptionCategory?.id));
    setTypeId(toSelectValue(product.typeId));

    setPrimaryExisting(product.primaryImage ?? []);
    setGalleryExisting(product.images ?? []);

    resetPendingImages();
  }, [product]);

  const loadOptions = async (
    currentBrandId: SelectValue,
    currentDescriptionCategoryId: SelectValue,
    currentTypeId: SelectValue,
  ) => {
    try {
      const data = await ProductApi.getFilteredOptions({
        brandIds:
          typeof currentBrandId === "number" && currentBrandId > 0
            ? [currentBrandId]
            : [],
        descriptionCategoryIds:
          typeof currentDescriptionCategoryId === "number" &&
          currentDescriptionCategoryId > 0
            ? [currentDescriptionCategoryId]
            : [],
        typeIds:
          typeof currentTypeId === "number" && currentTypeId > 0
            ? [currentTypeId]
            : [],
      });

      setBrands((prev) =>
        keepSelectedOption(
          data.brands ?? [],
          prev,
          currentBrandId,
          typeof currentBrandId === "number" &&
            Number(product?.brand?.id) === currentBrandId
            ? {
                id: currentBrandId,
                name: product?.brand?.name ?? `ID ${currentBrandId}`,
              }
            : undefined,
        ),
      );

      setDescriptionCategories((prev) =>
        keepSelectedOption(
          data.descriptionCategories ?? [],
          prev,
          currentDescriptionCategoryId,
          typeof currentDescriptionCategoryId === "number" &&
            Number(product?.descriptionCategory?.id) ===
              currentDescriptionCategoryId
            ? {
                id: currentDescriptionCategoryId,
                name:
                  product?.descriptionCategory?.name ??
                  `ID ${currentDescriptionCategoryId}`,
              }
            : undefined,
        ),
      );

      setTypes((prev) =>
        keepSelectedOption(
          data.types ?? [],
          prev,
          currentTypeId,
          typeof currentTypeId === "number" &&
            Number(product?.typeId) === currentTypeId
            ? {
                id: currentTypeId,
                name:
                  product?.typeName ??
                  product?.typeName ??
                  `ID ${currentTypeId}`,
              }
            : undefined,
        ),
      );
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!product) return;
    void loadOptions(brandId, descriptionCategoryId, typeId);
  }, [product, brandId, descriptionCategoryId, typeId]);

  useEffect(() => {
    primaryPreviews.forEach((u) => {
      try {
        URL.revokeObjectURL(u);
      } catch {}
    });
    const next = primaryNew.map((f) => URL.createObjectURL(f));
    setPrimaryPreviews(next);
    return () =>
      next.forEach((u) => {
        try {
          URL.revokeObjectURL(u);
        } catch {}
      });
  }, [primaryNew]);

  useEffect(() => {
    galleryPreviews.forEach((u) => {
      try {
        URL.revokeObjectURL(u);
      } catch {}
    });
    const next = galleryNew.map((f) => URL.createObjectURL(f));
    setGalleryPreviews(next);
    return () =>
      next.forEach((u) => {
        try {
          URL.revokeObjectURL(u);
        } catch {}
      });
  }, [galleryNew]);

  const handlePrimaryChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setPrimaryNew(Array.from(e.target.files ?? []));
  const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setGalleryNew(Array.from(e.target.files ?? []));

  const removePrimaryNew = (i: number) =>
    setPrimaryNew((prev) => prev.filter((_, idx) => idx !== i));
  const removeGalleryNew = (i: number) =>
    setGalleryNew((prev) => prev.filter((_, idx) => idx !== i));

  const removePrimaryExisting = (i: number) => {
    setPrimaryExisting((p) => p.filter((_, idx) => idx !== i));
    const newReplace = { ...replacePrimary };
    delete newReplace[i];
    setReplacePrimary(newReplace);
  };

  const removeGalleryExisting = (i: number) => {
    setGalleryExisting((p) => p.filter((_, idx) => idx !== i));
    const newReplace = { ...replaceGallery };
    delete newReplace[i];
    setReplaceGallery(newReplace);
  };

  const replacePrimaryExisting = (
    i: number,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReplacePrimary((prev) => ({ ...prev, [i]: file }));
  };

  const replaceGalleryExistingHandler = (
    i: number,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReplaceGallery((prev) => ({ ...prev, [i]: file }));
  };

  const validate = () => {
    if (!name.trim()) return "Введите название";
    if (price === "" || Number.isNaN(Number(price))) return "Введите цену";
    if (!primaryNew.length && !primaryExisting.length)
      return "Загрузите хотя бы одно основное изображение";
    return null;
  };

  const submit = async () => {
    const err = validate();
    if (err) return alert(err);
    setLoading(true);

    try {
      const fd = new FormData();

      if (name !== product.name) fd.append("name", name);
      if (description !== product.description)
        fd.append("description", description);
      if (price !== product.price && price !== "")
        fd.append("price", String(price));
      if (hasStock !== product.hasStock)
        fd.append("hasStock", String(hasStock));

      const submitBrandId = toSubmitId(brandId);
      const submitDescriptionCategoryId = toSubmitId(descriptionCategoryId);
      const submitTypeId = toSubmitId(typeId);

      if (submitBrandId !== Number(product.brand?.id ?? 0))
        fd.append("brandId", String(submitBrandId));
      if (
        submitDescriptionCategoryId !==
        Number(product.descriptionCategory?.id ?? 0)
      )
        fd.append("descriptionCategoryId", String(submitDescriptionCategoryId));
      if (submitTypeId !== Number(product.typeId ?? 0))
        fd.append("typeId", String(submitTypeId));

      if (primaryNew.length) {
        primaryNew.forEach((f) => fd.append("primaryFiles", f));
      }

      Object.entries(replacePrimary).forEach(([idxStr, file]) => {
        fd.append("replacePrimaryFiles", file);
        fd.append("replacePrimaryIndexes", idxStr);
      });

      const removedPrimary = (product.primaryImage ?? []).filter(
        (url: string, i: number) =>
          !primaryExisting.includes(url) || replacePrimary[i],
      );
      removedPrimary.forEach((p: string) => fd.append("removePrimaryPaths", p));

      if (galleryNew.length) {
        galleryNew.forEach((f) => fd.append("galleryFiles", f));
      }

      Object.entries(replaceGallery).forEach(([idxStr, file]) => {
        fd.append("replaceGalleryFiles", file);
        fd.append("replaceGalleryIndexes", idxStr);
      });

      const removedGallery = (product.images ?? []).filter(
        (url: string, i: number) =>
          !galleryExisting.includes(url) || replaceGallery[i],
      );
      removedGallery.forEach((p: string) => fd.append("removeGalleryPaths", p));

      await ProductApi.update(product.id, fd);

      resetPendingImages();
      onUpdated();
      onClose?.();
    } catch (err) {
      console.error(err);
      alert("Ошибка при обновлении продукта");
    } finally {
      setLoading(false);
    }
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    if (v === "") setPrice("");
    else {
      const n = Number(v);
      setPrice(Number.isNaN(n) ? "" : n);
    }
  };

  if (!product) return null;

  return (
    <div className="space-y-4 border p-4 rounded">
      <h3 className="font-medium">Редактировать продукт</h3>

      <input
        className="input"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Название"
      />
      <textarea
        className="input"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Описание"
      />

      <div className="text-sm mb-1">Цена</div>
      <input
        className="input w-32"
        type="number"
        value={price}
        onChange={handlePriceChange}
        placeholder="Цена"
      />

      <div className="text-sm mb-1">Старая цена</div>
      <input
        className="input w-32"
        type="number"
        value={product.oldPrice ?? ""}
        onChange={() => {}}
        placeholder="Старая цена"
        disabled
      />

      {product?.storedFile && (
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm">Использовать StoredFile:</span>
          <Button
            type="button"
            variant="outline"
            onClick={async () => {
              try {
                setLoading(true);
                await StoredFileApi.switchById(product.storedFile?.id ?? 0);
                setUseStoredFile((prev) => !prev);
                alert(`useStoredFile теперь ${!useStoredFile}`);
              } catch (err) {
                console.error(err);
                alert("Ошибка при переключении useStoredFile");
              } finally {
                setLoading(false);
              }
            }}
            disabled={loading}
          >
            {useStoredFile ? "ON" : "OFF"}
          </Button>
          <span className="text-sm">
            Текущий статус: {useStoredFile ? "используется" : "не используется"}
          </span>
        </div>
      )}

      <label className="flex gap-2 items-center text-sm">
        <input
          type="checkbox"
          checked={hasStock}
          onChange={(e) => setHasStock(e.target.checked)}
        />
        Есть в наличии
      </label>

      <div className="flex flex-col gap-2">
        <select
          className="input"
          value={brandId}
          onChange={(e) =>
            setBrandId(e.target.value === "" ? "" : Number(e.target.value))
          }
        >
          <option value="">Выберите бренд</option>
          {brands.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>

        <select
          className="input"
          value={descriptionCategoryId}
          onChange={(e) =>
            setDescriptionCategoryId(
              e.target.value === "" ? "" : Number(e.target.value),
            )
          }
        >
          <option value="">Выберите категорию</option>
          {descriptionCategories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          className="input"
          value={typeId}
          onChange={(e) =>
            setTypeId(e.target.value === "" ? "" : Number(e.target.value))
          }
        >
          <option value="">Выберите тип</option>
          {types.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <div className="text-sm mb-1">Основные изображения</div>
        <label className="cursor-pointer">
          <div
            className={`p-4 border-2 border-dashed rounded-lg flex items-center justify-center gap-2 transition ${
              primaryPreviews.length
                ? "border-amber-500 bg-amber-50"
                : "hover:border-indigo-400 hover:bg-indigo-50"
            }`}
          >
            <span className="text-indigo-600 font-bold">⬆</span>
            <span className="text-sm text-gray-600">Загрузить файлы</span>
            {primaryPreviews.length > 0 && (
              <span className="text-xs text-amber-700">
                Новых: {primaryPreviews.length} (еще не сохранены)
              </span>
            )}
          </div>
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handlePrimaryChange}
          />
        </label>

        {primaryPreviews.length > 0 && (
          <div className="mt-2">
            <div className="text-xs font-medium text-amber-700 mb-1">
              Новые (еще не сохранены)
            </div>
            <div className="flex gap-2 flex-wrap">
              {primaryPreviews.map((src, i) => (
                <div
                  key={`new-primary-${i}`}
                  className="relative w-24 h-24 rounded border-2 border-amber-500 bg-amber-50"
                >
                  <img
                    src={src}
                    className="w-24 h-24 object-cover rounded"
                    alt={`new-primary-${i}`}
                  />
                  <span className="absolute left-1 top-1 text-[10px] px-1 rounded bg-amber-600 text-white">
                    NEW
                  </span>
                  <button
                    type="button"
                    onClick={() => removePrimaryNew(i)}
                    className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-2 flex-wrap mt-2">
          {primaryExisting.map((src, i) => (
            <div key={`exist-primary-${i}`} className="relative w-24 h-24">
              <img
                src={getImageSrc(src, replacePrimary[i])}
                className="w-24 h-24 object-cover rounded border flex-shrink-0"
                onError={(e) => {
                  const img = e.currentTarget as HTMLImageElement;
                  img.src = placeholderImage;
                }}
              />
              {replacePrimary[i] && (
                <span className="absolute left-1 top-1 text-[10px] px-1 rounded bg-indigo-600 text-white">
                  Замена
                </span>
              )}
              <button
                type="button"
                onClick={() => removePrimaryExisting(i)}
                className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
              >
                ×
              </button>
              <label className="absolute bottom-0 left-0 right-0 cursor-pointer bg-black bg-opacity-30 text-white text-xs text-center">
                Заменить
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => replacePrimaryExisting(i, e)}
                />
              </label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="text-sm mb-1">Галерея</div>
        <label className="cursor-pointer">
          <div
            className={`p-4 border-2 border-dashed rounded-lg flex items-center justify-center gap-2 transition ${
              galleryPreviews.length
                ? "border-amber-500 bg-amber-50"
                : "hover:border-indigo-400 hover:bg-indigo-50"
            }`}
          >
            <span className="text-indigo-600 font-bold">⬆</span>
            <span className="text-sm text-gray-600">Загрузить файлы</span>
            {galleryPreviews.length > 0 && (
              <span className="text-xs text-amber-700">
                Новых: {galleryPreviews.length} (еще не сохранены)
              </span>
            )}
          </div>
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleGalleryChange}
          />
        </label>

        {galleryPreviews.length > 0 && (
          <div className="mt-2">
            <div className="text-xs font-medium text-amber-700 mb-1">
              Новые (еще не сохранены)
            </div>
            <div className="flex gap-2 flex-wrap">
              {galleryPreviews.map((src, i) => (
                <div
                  key={`new-gallery-${i}`}
                  className="relative w-20 h-20 rounded border-2 border-amber-500 bg-amber-50"
                >
                  <img
                    src={src}
                    className="w-20 h-20 object-cover rounded"
                    alt={`new-gallery-${i}`}
                  />
                  <span className="absolute left-1 top-1 text-[10px] px-1 rounded bg-amber-600 text-white">
                    NEW
                  </span>
                  <button
                    type="button"
                    onClick={() => removeGalleryNew(i)}
                    className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-2 flex-wrap mt-2">
          {galleryExisting.map((src, i) => (
            <div key={`exist-gallery-${i}`} className="relative w-20 h-20">
              <img
                src={getImageSrc(src, replaceGallery[i])}
                className="w-20 h-20 object-cover rounded border flex-shrink-0"
                onError={(e) => {
                  const img = e.currentTarget as HTMLImageElement;
                  img.src = placeholderImage;
                }}
              />
              {replaceGallery[i] && (
                <span className="absolute left-1 top-1 text-[10px] px-1 rounded bg-indigo-600 text-white">
                  Замена
                </span>
              )}
              <button
                type="button"
                onClick={() => removeGalleryExisting(i)}
                className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
              >
                ×
              </button>
              <label className="absolute bottom-0 left-0 right-0 cursor-pointer bg-black bg-opacity-30 text-white text-xs text-center">
                Заменить
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => replaceGalleryExistingHandler(i, e)}
                />
              </label>
            </div>
          ))}
        </div>
      </div>

      <Button type="button" onClick={submit} disabled={loading}>
        {loading ? "Сохраняем..." : "Сохранить продукт"}
      </Button>
      <ProductDeleteButton productId={product.id} onDeleted={onUpdated} />
    </div>
  );
}
