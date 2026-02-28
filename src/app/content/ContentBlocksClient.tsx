"use client";

import React, { useEffect, useState } from "react";
import { ResponseContentBlock } from "../api/content-block/interface/response-content-block.interface";
import { ContentBlockRenderer } from "./ContentBlockRenderer";
import { contentBlockEndpoints } from "../api/config";

export const ContentBlocksClient: React.FC<{ categoryId: number | string }> = ({
  categoryId,
}) => {
  const [blocks, setBlocks] = useState<ResponseContentBlock[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    const url = contentBlockEndpoints.getByCategoryId(categoryId);

    fetch(url)
      .then(async (res) => {
        if (!res.ok) throw new Error(`Ошибка ${res.status}`);
        return (await res.json()) as ResponseContentBlock[];
      })
      .then((data) => {
        if (!mounted) return;
        const sorted = Array.isArray(data)
          ? data.slice().sort((a, b) => a.order - b.order)
          : [];
        setBlocks(sorted);
      })
      .catch((err) => {
        if (!mounted) return;
        console.error(err);
        setError(err.message || "Fetch error");
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [categoryId]);

  if (loading) return <div>Загрузка контент-блоков...</div>;
  if (error) return <div style={{ color: "red" }}>Ошибка: {error}</div>;
  if (!blocks || blocks.length === 0) return <div>Блоки не найдены.</div>;

  return (
    <div>
      {blocks.map((block) => (
        <div key={block.id} style={{ marginBottom: 20 }}>
          <ContentBlockRenderer block={block} />
        </div>
      ))}
    </div>
  );
};
