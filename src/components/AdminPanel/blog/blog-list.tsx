"use client";

import Image from "next/image";
import { Button } from "../UI/Button";
import { imageEndpoints } from "@/app/api/config";
import { BlogListProps } from "./type/blog-list-props.type";

export function BlogList({
  blogs,
  onSelect,
  refresh,
  loading = false,
}: BlogListProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="text-sm text-gray-500">Список блогов</div>

      {blogs.length === 0 ? (
        <div className="text-gray-400 text-sm">Блоги не найдены</div>
      ) : (
        <div className="flex flex-col gap-2">
          {blogs.map((b) => (
            <div
              key={b.id}
              onClick={() => onSelect(b)}
              className="p-3 border rounded hover:bg-indigo-50 cursor-pointer flex gap-3 items-center"
            >
              <div className="relative w-16 h-16 flex-shrink-0">
                <Image
                  src={
                    b.image ? imageEndpoints.blog(b.image) : "/placeholder.png"
                  }
                  alt={b.title || ""}
                  fill
                  style={{ objectFit: "cover" }}
                  className="rounded"
                />
              </div>
              <div className="flex-1">
                <div className="font-medium">{b.title}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-center">
        <Button onClick={refresh} disabled={loading}>
          {loading ? "Загрузка..." : "Обновить список"}
        </Button>
      </div>
    </div>
  );
}
