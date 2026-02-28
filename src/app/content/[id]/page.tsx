import React from "react";
import { ContentBlocksClient } from "../ContentBlocksClient";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: 24 }}>
      <ContentBlocksClient categoryId={id} />
    </main>
  );
}
