import React from "react";
import BlogDetailsClient from "./BlogDetailsClient";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <BlogDetailsClient id={id} />;
}
