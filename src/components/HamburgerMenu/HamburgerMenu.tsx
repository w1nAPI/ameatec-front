"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import styles from "./HamburgerMenu.module.css";

type DescriptionCategory = {
  id: number;
  name: string;
  slug?: string;
};

type Item = {
  id: number;
  name: string;
  slug?: string;
  descriptionCategories?: DescriptionCategory[];
};

interface Props {
  catalogItems?: Item[];
  brandItems?: Item[];
}

export default function HamburgerMenu({
  catalogItems = [],
  brandItems = [],
}: Props) {
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<"catalog" | null>(null);
  const [openSubcategories, setOpenSubcategories] = useState<number | null>(
    null,
  );

  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const searchParams = useSearchParams();

  const buildHrefWithParams = useCallback(
    (updates: Record<string, string | number | null>) => {
      const params = new URLSearchParams(searchParams?.toString());

      Object.entries(updates).forEach(([key, val]) => {
        if (val === null || val === undefined) params.delete(key);
        else params.set(key, String(val));
      });

      const s = params.toString();
      return s ? `/catalog?${s}` : "/catalog";
    },
    [searchParams],
  );

  const toggleMenu = () => setOpen((s) => !s);

  const closeMenu = () => {
    setOpen(false);
    setActiveDropdown(null);
    setOpenSubcategories(null);
    buttonRef.current?.focus();
  };

  const toggleDropdown = () => {
    setActiveDropdown((prev) => (prev ? null : "catalog"));
  };

  const toggleSubcategory = (id: number) => {
    setOpenSubcategories((prev) => (prev === id ? null : id));
  };
 
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (
        open &&
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        !buttonRef.current?.contains(e.target as Node)
      ) {
        closeMenu();
      }
    }

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeMenu();
    }

    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={`${styles.wrapper} ${open ? styles.open : ""}`}> 
      <button
        ref={buttonRef}
        className={`${styles.burgerButton} ${open ? styles.open : ""}`}
        onClick={toggleMenu}
        aria-expanded={open}
      >
        <span className={styles.bar} />
        <span className={styles.bar} />
        <span className={styles.bar} />
      </button>

      <div
        className={`${styles.backdrop} ${open ? styles.backdropOpen : ""}`}
        onClick={closeMenu}
      />

      <aside
        className={`${styles.panel} ${open ? styles.panelOpen : ""}`}
        ref={menuRef}
      >
        <header className={styles.header}>
          <h2 className={styles.title}>Меню</h2>
          <button className={styles.closeBtn} onClick={closeMenu}>
            ×
          </button>
        </header>

        <div className={styles.content}>
          <ul className={styles.menuList}> 
            <li>
              <button className={styles.menuTitle} onClick={toggleDropdown}>
                Каталог
                <span
                  className={`${styles.chev} ${
                    activeDropdown ? styles.chevOpen : ""
                  }`}
                />
              </button>

              <ul
                className={`${styles.submenu} ${
                  activeDropdown ? styles.submenuOpen : ""
                }`}
              >
                {catalogItems.length === 0 && (
                  <li className={styles.empty}>Категорий пока нет</li>
                )}

                {catalogItems.map((item) => (
                  <li key={item.id} className={styles.submenuItem}>
                    <div className={styles.submenuItemHeader}>
                      <Link
                        href={buildHrefWithParams({
                          category: item.id,
                          desc: null,
                        })}
                        onClick={closeMenu}
                      >
                        {item.name}
                      </Link>

                      {item.descriptionCategories?.length ? (
                        <span
                          className={`${styles.chev} ${
                            openSubcategories === item.id ? styles.chevOpen : ""
                          }`}
                          onClick={() => toggleSubcategory(item.id)}
                        />
                      ) : null}
                    </div>

                    {item.descriptionCategories?.length ? (
                      <ul
                        className={`${styles.submenu} ${
                          openSubcategories === item.id
                            ? styles.submenuOpen
                            : ""
                        }`}
                      >
                        {item.descriptionCategories.map((desc) => (
                          <li key={desc.id}>
                            <Link
                              href={buildHrefWithParams({
                                category: item.id,
                                desc: desc.id,
                              })}
                              onClick={closeMenu}
                            >
                              {desc.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
              </ul>
            </li> 
            <li className={styles.simpleItem}>
              <Link href="/brand" onClick={closeMenu}>
                Бренды
              </Link>
            </li>
            <li className={styles.simpleItem}>
              <Link href="/about" onClick={closeMenu}>
                О нас
              </Link>
            </li>
            <li className={styles.simpleItem}>
              <Link href="/certificate" onClick={closeMenu}>
                Сертификаты
              </Link>
            </li>
            <li className={styles.simpleItem}>
              <Link href="/blog" onClick={closeMenu}>
                Блог
              </Link>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
