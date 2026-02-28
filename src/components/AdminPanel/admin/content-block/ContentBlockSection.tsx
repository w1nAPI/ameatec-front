"use client";

import { ContentBlockApi } from "@/app/api/content-block/ContentBlockApi";
import { ResponseContentBlock } from "@/app/api/content-block/interface/response-content-block.interface";
import { useCallback, useEffect, useRef, useState } from "react";
import { ContentBlockCreateForm } from "./ContentBlockCreateForm";
import { ContentBlockList } from "./ContentBlockList";
import { ContentBlockUpdateForm } from "./ContentBlockUpdateForm";
import { Button } from "../../UI/Button";
import { Role } from "../../enum/Role.enum";
import { AdminSectionProps } from "../../interface/AdminSectionProps.interface";

export function ContentBlockSection({ userRole }: AdminSectionProps) {
  const kingAdmin = [Role.MODERATOR, Role.HOLDER].includes(userRole);
  const allAdmin = [Role.MODERATOR, Role.HOLDER, Role.EDITOR].includes(
    userRole,
  );

  const [blocks, setBlocks] = useState<ResponseContentBlock[]>([]);
  const [selected, setSelected] = useState<ResponseContentBlock | null>(null);
  const [loading, setLoading] = useState(false);

  const editRef = useRef<HTMLDivElement | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await ContentBlockApi.getAll();
      setBlocks(res);
    } catch (e) {
      console.error("Ошибка загрузки блоков", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  useEffect(() => {
    if (selected && editRef.current) {
      editRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [selected]);

  const handleSelect = (block: ResponseContentBlock) => {
    setSelected(block);
  };

  const handleUpdated = async () => {
    await refresh();
    setSelected(null);
  };

  const handleDeleted = async () => {
    await refresh();
    setSelected(null);
  };

  return (
    <div className="flex flex-col gap-6">
      {allAdmin && <ContentBlockCreateForm onCreated={refresh} />}
      {kingAdmin && (
        <>
          <ContentBlockList
            blocks={blocks}
            onSelect={handleSelect}
            refresh={refresh}
            loading={loading}
          />

          {selected && (
            <div ref={editRef} className="animate-fadeIn">
              <ContentBlockUpdateForm
                key={selected.id}
                block={selected}
                onUpdated={handleUpdated}
                onDeleted={handleDeleted}
              />

              <div className="flex justify-end mt-2">
                <Button onClick={() => setSelected(null)} variant="outline">
                  Закрыть редактирование
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
