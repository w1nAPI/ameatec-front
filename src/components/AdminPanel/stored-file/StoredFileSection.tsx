"use client";

import { useCallback, useEffect, useState } from "react";
import { StoredFile } from "@/app/api/stored-file/interface/stored-file.interface";
import { Button } from "../UI/Button";
import { StoredFileApi } from "@/app/api/stored-file/StoredFileApi";
import { AdminSectionProps } from "../interface/AdminSectionProps.interface";
import { Role } from "../enum/Role.enum";

export function StoredFileSection({ userRole }: AdminSectionProps) {
  const kingAdmin = [Role.HOLDER].includes(userRole);

  const [files, setFiles] = useState<StoredFile[]>([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const data = await StoredFileApi.getAll();
      setFiles(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Ошибка загрузки файлов", err);
      showToast("Ошибка при загрузке файлов");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const handleToggleAll = async () => {
    try {
      setLoading(true);
      await StoredFileApi.switchAll();
      await fetchAll();
      showToast("Все файлы успешно переключены");
    } catch (err) {
      console.error("switchAll error", err);
      showToast("Ошибка при переключении файлов");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 relative">
      {kingAdmin && (
        <>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">Файлы</h3>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleToggleAll}
                disabled={loading}
              >
                Переключить StoredFile у всех продуктов с Ozon
              </Button>
            </div>
          </div>
          {toast && (
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 mb-4 px-4 py-2 bg-green-500 text-white rounded shadow">
              {toast}
            </div>
          )}
        </>
      )}
    </div>
  );
}
