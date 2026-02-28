"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "../UI/Button";
import { ResponseBlogAll } from "@/app/api/blog/interface/response-blog-all.interface.";
import { BlogApi } from "@/app/api/blog/BlogApi";
import { BlogCreateForm } from "./blog-create-form";
import { BlogList } from "./blog-list";
import { BlogUpdateForm } from "./blog-update-form";
import { AdminSectionProps } from "../interface/AdminSectionProps.interface";
import { Role } from "../enum/Role.enum";

export function BlogSection({ userRole }: AdminSectionProps) {
  const kingAdmin = [Role.MODERATOR, Role.HOLDER].includes(userRole);
  const allAdmin = [Role.MODERATOR, Role.HOLDER, Role.EDITOR].includes(
    userRole,
  );
  const [blogs, setBlogs] = useState<ResponseBlogAll[]>([]);
  const [selected, setSelected] = useState<ResponseBlogAll | null>(null);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      const res = await BlogApi.getAll(0, 100);
      setBlogs(Array.isArray(res) ? res : []);
    } catch (e: unknown) {
      console.error("Ошибка загрузки блогов", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const handleSelect = (blog: ResponseBlogAll) => {
    setSelected(blog);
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
      {allAdmin && <BlogCreateForm onCreated={refresh} />}
      {kingAdmin && (
        <>
          <BlogList
            blogs={blogs}
            onSelect={handleSelect}
            refresh={refresh}
            loading={loading}
          />
          {selected && (
            <div className="border rounded-lg p-4 bg-gray-50">
              <BlogUpdateForm
                blog={selected}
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
