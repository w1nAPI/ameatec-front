"use client";

import { useState } from "react";
import { StoredFile } from "@/app/api/stored-file/interface/stored-file.interface";
import { imageEndpoints } from "@/app/api/config";
import { Button } from "../UI/Button";
import { StoredFileApi } from "@/app/api/stored-file/StoredFileApi";
export function StoredFileItem({
  file,
  refresh,
}: {
  file: StoredFile;
  refresh: () => Promise<void>;
}) {
  const [loading, setLoading] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  const thumb =
    (file.primaryImage &&
      file.primaryImage.length > 0 &&
      file.primaryImage[0]) ||
    (file.images && file.images.length > 0 && file.images[0]) ||
    null;

  const thumbUrl = thumb
    ? imageEndpoints.storedFile(thumb)
    : "/placeholder.png";

  const handleToggle = async () => {
    setLoading(true);
    try {
      await StoredFileApi.switchById(file.id);
      await refresh();
    } catch (err) {
      console.error("Ошибка переключения файла", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="border rounded p-3 flex gap-3 items-start">
        <img
          src={thumbUrl}
          alt={`file-${file.id}`}
          className="w-20 h-20 object-cover rounded"
          onError={(e) => {
            const img = e.currentTarget as HTMLImageElement;
            img.src = "/placeholder.png";
          }}
        />

        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <div className="font-medium text-sm">Файл #{file.id}</div>
              <div className="text-xs text-gray-500">
                productId: {file.productId}
              </div>
              <div className="text-xs text-gray-500">
                primary: {file.filePrimaryImageName?.length ?? 0}, images:{" "}
                {file.fileImagesName?.length ?? 0}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Button  onClick={() => setPreviewOpen(true)}>
                Просмотр
              </Button>
              <Button
                variant="outline"
    
                onClick={handleToggle}
                disabled={loading}
              >
                {loading ? "..." : "Переключить"}
              </Button>
            </div>
          </div>

          <div className="text-xs mt-2 text-gray-600">
            Обновлён: {new Date(file.updatedAt).toLocaleString()}
          </div>
        </div>
      </div>
    </>
  );
}
