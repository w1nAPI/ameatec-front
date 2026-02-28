"use client";

import React from "react";

interface CopyLinkProps {
  text: string;
  children: React.ReactNode;
  className?: string;
}

export default function CopyLink({ text, children, className }: CopyLinkProps) {
  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(text);
      alert("Скопировано в буфер!");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <span className={className} onClick={handleClick} style={{ cursor: "pointer" }}>
      {children}
    </span>
  );
}