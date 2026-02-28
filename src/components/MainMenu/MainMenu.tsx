"use client";

import React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import styles from "./MainMenu.module.css";
import { imageEndpoints } from "@/app/api/config";

type DescriptionCategory = {
  id: number;
  ozonId?: number;
  name: string;
  description?: string | null;
};

type ContentBlock = {
  id: number;
  title?: string | null;
  text?: string | null;
};

export type CategoryItem = {
  id: number;
  name: string;
  slug?: string;
  image?: string;
  type?: string;
  descriptionCategories?: DescriptionCategory[];
  contentBlocks?: ContentBlock[];
};

interface MainMenuProps {
  catalogItems?: CategoryItem[];
  brandItems?: CategoryItem[];
}

const PLACEHOLDER = "/placeholder-category.png";
const CLOSE_ANIM_MS = 250;

export default function MainMenu({ catalogItems = [] }: MainMenuProps) {
  const [active, setActive] = React.useState<"catalog" | null>(null);
  const [hoveredId, setHoveredId] = React.useState<number | null>(null);
  const [isClosing, setIsClosing] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  const closeTimerRef = React.useRef<number | null>(null);

  const searchParams = useSearchParams();

  React.useEffect(() => setMounted(true), []);

  const clearCloseTimer = React.useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openCatalog = React.useCallback(() => {
    clearCloseTimer();
    if (isClosing) setIsClosing(false);
    setActive("catalog");
  }, [clearCloseTimer, isClosing]);

  const closeCatalogNow = React.useCallback(() => {
    clearCloseTimer();
    setActive(null);
    setHoveredId(null);
    setIsClosing(false);
  }, [clearCloseTimer]);

  const scheduleCloseCatalog = React.useCallback(() => {
    if (closeTimerRef.current !== null) return;
    setIsClosing(true);
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActive(null);
      setHoveredId(null);
      setIsClosing(false);
      closeTimerRef.current = null;
    }, CLOSE_ANIM_MS);
  }, [clearCloseTimer]);

  React.useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  React.useEffect(() => {
    if (active === "catalog" && catalogItems.length > 0 && hoveredId === null) {
      setHoveredId(catalogItems[0].id);
    }
  }, [active, catalogItems, hoveredId]);

  const activeItem = React.useMemo(
    () =>
      catalogItems.find((c) => c.id === hoveredId) ?? catalogItems[0] ?? null,
    [catalogItems, hoveredId],
  );

  const getImageUrl = React.useCallback((path?: string) => {
    if (!path) return PLACEHOLDER;
    if (
      path.startsWith("http://") ||
      path.startsWith("https://") ||
      path.startsWith("/")
    ) {
      return path;
    }
    return imageEndpoints.category(path);
  }, []);

  const buildHrefWithParams = React.useCallback(
    (updates: Record<string, string | number | null>) => {
      const params = new URLSearchParams();
      if (searchParams) {
        for (const [k, v] of Array.from(searchParams.entries())) {
          params.set(k, v);
        }
      }
      for (const key of Object.keys(updates)) {
        const val = updates[key];
        if (val === null || val === undefined) {
          params.delete(key);
        } else {
          params.set(key, String(val));
        }
      }
      const s = params.toString();
      return s ? `/catalog?${s}` : "/catalog";
    },
    [searchParams],
  );

  return (
    <NavigationMenu className={styles.navigationMenu} viewport={false}>
      <NavigationMenuList className={styles.menuList}>
        <NavigationMenuItem
          className={styles.dropdownWrapper}
          onMouseEnter={openCatalog}
          onMouseLeave={scheduleCloseCatalog}
          onFocusCapture={openCatalog}
          onBlurCapture={(e) => {
            const next = e.relatedTarget as Node | null;
            if (!e.currentTarget.contains(next)) scheduleCloseCatalog();
          }}
        >
          <button
            type="button"
            className={cn(navigationMenuTriggerStyle(), styles.menuLink)}
            aria-haspopup="menu"
            aria-expanded={active === "catalog" && !isClosing}
            onClick={() => {
              if (active === "catalog") scheduleCloseCatalog();
              else openCatalog();
            }}
          >
            <Link
              href="/catalog"
              className={cn(navigationMenuTriggerStyle(), styles.menuLink)}
              aria-haspopup="menu"
              aria-expanded={active === "catalog" && !isClosing}
              onMouseEnter={openCatalog}
              onFocus={openCatalog}
            >
              Каталог
            </Link>
          </button>
          {mounted && (active === "catalog" || isClosing) && (
            <div
              className={cn(
                styles.dropdown,
                isClosing && styles["dropdown--closing"],
              )}
              role="menu"
              aria-label="Каталог"
              onMouseEnter={openCatalog}
              onMouseLeave={scheduleCloseCatalog}
            >
              <div className={styles.dropdownInner}>
                <aside className={cn(styles.leftColumn, styles.noScrollbar)}>
                  <ul className={styles.categoryList}>
                    {catalogItems.map((item) => {
                      const isActive = activeItem?.id === item.id;
                      const href =
                        item.type === "CONTENT"
                          ? `/content/${item.id}`
                          : buildHrefWithParams({
                              category: item.id,
                              desc: null,
                            });
                      return (
                        <li key={item.id} className={styles.categoryRow}>
                          <Link
                            href={href}
                            className={cn(
                              styles.categoryLink,
                              isActive && styles.categoryLinkActive,
                            )}
                            onMouseEnter={() => {
                              clearCloseTimer();
                              setIsClosing(false);
                              setHoveredId(item.id);
                            }}
                            onFocus={() => {
                              clearCloseTimer();
                              setIsClosing(false);
                              setHoveredId(item.id);
                            }}
                          >
                            <span className={styles.rowLeft}>
                              <img
                                src={getImageUrl(item.image)}
                                alt={item.name}
                                className={styles.rowThumb}
                                onError={(e) => {
                                  (e.currentTarget as HTMLImageElement).src =
                                    PLACEHOLDER;
                                }}
                              />
                            </span>

                            <span className={styles.rowBody}>
                              <span className={styles.rowTitle}>
                                {item.name}
                              </span>
                              <span className={styles.rowMeta}>
                                {item.type === "SHOP"
                                  ? "Продукция"
                                  : item.type === "CONTENT"
                                    ? "Статья"
                                    : "Категория"}
                              </span>
                            </span>

                            <span className={styles.rowChevron} aria-hidden>
                              ➜
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </aside>

                {activeItem?.type === "SHOP" && (
                  <section className={styles.rightPanel}>
                    <div
                      className={cn(styles.detailsScroll, styles.noScrollbar)}
                    >
                      <div className={styles.sectionTitle}>Разделы</div>
                      <ul className={styles.sectionList}>
                        {activeItem.descriptionCategories?.length ? (
                          activeItem.descriptionCategories.map((d) => (
                            <li key={d.id} className={styles.sectionItem}>
                              <Link
                                href={buildHrefWithParams({
                                  desc: d.id,
                                  category: activeItem.id,
                                })}
                                className={styles.sectionLink}
                                onClick={closeCatalogNow}
                              >
                                {d.name}
                              </Link>
                              {d.description && (
                                <div className={styles.sectionText}>
                                  {d.description}
                                </div>
                              )}
                            </li>
                          ))
                        ) : (
                          <li className={styles.emptyText}>
                            Разделов пока нет
                          </li>
                        )}
                      </ul>
                      {!activeItem?.type && (
                        <div className={styles.emptyText}>
                          Выберите категорию
                        </div>
                      )}
                    </div>
                  </section>
                )}
              </div>
            </div>
          )}
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link
            href="/brand"
            className={cn(navigationMenuTriggerStyle(), styles.menuLink)}
          >
            Бренды
          </Link>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <Link
            href="/about"
            className={cn(navigationMenuTriggerStyle(), styles.menuLink)}
          >
            О нас
          </Link>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <Link
            href="/certificate"
            className={cn(navigationMenuTriggerStyle(), styles.menuLink)}
          >
            Сертификаты
          </Link>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <Link
            href="/blog"
            className={cn(navigationMenuTriggerStyle(), styles.menuLink)}
          >
            Блог
          </Link>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
