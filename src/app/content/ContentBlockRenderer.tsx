"use client";
import React from "react";
import { ResponseContentBlock } from "../api/content-block/interface/response-content-block.interface";
import { HeaderTopTextBottom } from "@/components/ContentBlock/HeaderTopTextBottom";
import { HeaderTopTextLeftImageRight } from "@/components/ContentBlock/HeaderTopTextLeftImageRight";
import { HeaderLeftTextImageRight } from "@/components/ContentBlock/HeaderLeftTextImageRight";
export const ContentBlockRenderer: React.FC<{
  block: ResponseContentBlock;
}> = ({ block }) => {
  switch (block.layout) {
    case "HEADER_TOP_TEXT_BOTTOM":
      return <HeaderTopTextBottom block={block} />;
    case "HEADER_TOP_TEXT_LEFT_IMAGE_RIGHT":
      return <HeaderTopTextLeftImageRight block={block} />;
    case "HEADER_LEFT_TEXT_IMAGE_RIGHT":
      return <HeaderLeftTextImageRight block={block} />;
    default:
      return (
        <section style={{ padding: 16 }}>
          <h3>{block.title}</h3>
          <p>{block.text}</p>
          {block.image && (
            <img
              src={block.image}
              alt={block.title}
              style={{ maxWidth: "100%" }}
            />
          )}
        </section>
      );
  }
};
