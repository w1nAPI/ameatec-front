"use client";

import React, { useEffect, useMemo, useState } from "react";
import styles from "./FilterDrawer.module.css";
import { SelectedFilters } from "./type/SelectedFilters.types";
import { Props } from "./type/Props.type";

type Option = { id: number; name: string };
type SectionKey = "categories" | "descriptionCategories" | "types" | "brands";

const normalize = (v?: Partial<SelectedFilters>): SelectedFilters => ({
  categoryId: v?.categoryId,
  descriptionCategoryId: v?.descriptionCategoryId,
  typeId: v?.typeId,
  brandId: v?.brandId,
  q: v?.q ?? "",
});

export default function FilterDrawer({
  open,
  onClose,
  client,
  initial,
  onApply,
}: Props) {
  const [loadingOptions, setLoadingOptions] = useState(false);

  const [categories, setCategories] = useState<Option[]>([]);
  const [descriptionCategories, setDescriptionCategories] = useState<Option[]>(
    [],
  );
  const [types, setTypes] = useState<Option[]>([]);
  const [brands, setBrands] = useState<Option[]>([]);

  const [filters, setFilters] = useState<SelectedFilters>(() =>
    normalize(initial),
  );

  const [collapsed, setCollapsed] = useState<Record<SectionKey, boolean>>({
    categories: false,
    descriptionCategories: true,
    types: true,
    brands: true,
  });

  const [localSearch, setLocalSearch] = useState({
    categories: "",
    descriptionCategories: "",
    types: "",
    brands: "",
  });

  const toggleSingle = (current: number | undefined, id: number) =>
    current === id ? undefined : id;

  const toggleSection = (key: SectionKey) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const bodyClass = (key: SectionKey) =>
    `${styles.sectionBody} ${
      collapsed[key] ? styles.sectionBodyClosed : styles.sectionBodyOpen
    }`;

  const chevronClass = (key: SectionKey) =>
    `${styles.chevron} ${
      collapsed[key] ? styles.chevronClosed : styles.chevronOpen
    }`;

  const loadOptions = async (current: SelectedFilters) => {
    try {
      setLoadingOptions(true);

      const resp = await client.getFilteredOptionsFull({
        categoryId: current.categoryId,
        descriptionCategoryId: current.descriptionCategoryId,
        typeId: current.typeId,
        brandId: current.brandId,
      });

      setCategories(resp.categories ?? []);
      setDescriptionCategories(resp.descriptionCategories ?? []);
      setTypes(resp.types ?? []);
      setBrands(resp.brands ?? []);
    } catch (e) {
      console.error("Failed to load filter options", e);
    } finally {
      setLoadingOptions(false);
    }
  };

  useEffect(() => {
    setFilters(normalize(initial));
  }, [
    initial?.categoryId,
    initial?.descriptionCategoryId,
    initial?.typeId,
    initial?.brandId,
    initial?.q,
  ]);

  useEffect(() => {
    if (open) void loadOptions(filters);
  }, [open]);

  const updateRelations = (
    updater: (prev: SelectedFilters) => SelectedFilters,
  ) => {
    setFilters((prev) => {
      const next = updater(prev);

      const changed =
        prev.categoryId !== next.categoryId ||
        prev.descriptionCategoryId !== next.descriptionCategoryId ||
        prev.typeId !== next.typeId ||
        prev.brandId !== next.brandId;

      if (changed) void loadOptions(next);

      return next;
    });
  };

  const visibleCategories = useMemo(() => {
    const q = localSearch.categories.trim().toLowerCase();
    return q
      ? categories.filter((x) => x.name.toLowerCase().includes(q))
      : categories;
  }, [categories, localSearch.categories]);

  const visibleDescCats = useMemo(() => {
    const q = localSearch.descriptionCategories.trim().toLowerCase();
    return q
      ? descriptionCategories.filter((x) => x.name.toLowerCase().includes(q))
      : descriptionCategories;
  }, [descriptionCategories, localSearch.descriptionCategories]);

  const visibleTypes = useMemo(() => {
    const q = localSearch.types.trim().toLowerCase();
    return q ? types.filter((x) => x.name.toLowerCase().includes(q)) : types;
  }, [types, localSearch.types]);

  const visibleBrands = useMemo(() => {
    const q = localSearch.brands.trim().toLowerCase();
    return q ? brands.filter((x) => x.name.toLowerCase().includes(q)) : brands;
  }, [brands, localSearch.brands]);

  const resetFilters = () => {
    const reset: SelectedFilters = { q: "" };
    setFilters(reset);
    setLocalSearch({
      categories: "",
      descriptionCategories: "",
      types: "",
      brands: "",
    });
    void loadOptions(reset);
  };

  const applyFilters = () => {
    onApply?.(filters);
    onClose();
  };

  return (
    <div
      className={`${styles.wrapper} ${open ? styles.open : styles.closed}`}
      role="dialog"
      aria-modal="true"
    >
      <div className={styles.backdrop} onClick={onClose} />

      <aside className={styles.panel} aria-label="Фильтры">
        <header className={styles.header}>
          <h2 className={styles.title}>Фильтры</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть фильтры"
            className={styles.closeBtn}
          >
            ✕
          </button>
        </header>

        <div className={styles.content}>
          <div className={styles.searchBlock}>
            <label className={styles.label}>Поиск</label>
            <input
              type="text"
              value={filters.q ?? ""}
              onChange={(e) => setFilters((p) => ({ ...p, q: e.target.value }))}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  applyFilters();
                }
              }}
              placeholder="По названию товара..."
              className={styles.input}
            />
          </div>

          <section className={styles.group}>
            <button
              type="button"
              className={styles.sectionToggle}
              onClick={() => toggleSection("categories")}
            >
              <span>Категория</span>
              <span className={chevronClass("categories")}>▾</span>
            </button>

            <div className={bodyClass("categories")}>
              <div className={styles.sectionBodyInner}>
                <div className={styles.smallText}>
                  {loadingOptions
                    ? "обновление..."
                    : `${categories.length} вариантов`}
                </div>
                <input
                  className={styles.smallInput}
                  placeholder="Поиск категории..."
                  value={localSearch.categories}
                  onChange={(e) =>
                    setLocalSearch((s) => ({
                      ...s,
                      categories: e.target.value,
                    }))
                  }
                />
                <div className={styles.list}>
                  {visibleCategories.map((c) => (
                    <label key={c.id} className={styles.row}>
                      <input
                        type="checkbox"
                        checked={filters.categoryId === c.id}
                        onChange={() =>
                          updateRelations((p) => ({
                            ...p,
                            categoryId: toggleSingle(p.categoryId, c.id),
                            descriptionCategoryId: undefined,
                          }))
                        }
                      />
                      <span className={styles.caption}>{c.name}</span>
                    </label>
                  ))}
                  {visibleCategories.length === 0 && (
                    <div className={styles.empty}>Ничего не найдено</div>
                  )}
                </div>
              </div>
            </div>
          </section>

          <section className={styles.group}>
            <button
              type="button"
              className={styles.sectionToggle}
              onClick={() => toggleSection("descriptionCategories")}
            >
              <span>Подкатегория</span>
              <span className={chevronClass("descriptionCategories")}>▾</span>
            </button>

            <div className={bodyClass("descriptionCategories")}>
              <div className={styles.sectionBodyInner}>
                <div className={styles.smallText}>
                  {descriptionCategories.length} вариантов
                </div>
                <input
                  className={styles.smallInput}
                  placeholder="Поиск подкатегории..."
                  value={localSearch.descriptionCategories}
                  onChange={(e) =>
                    setLocalSearch((s) => ({
                      ...s,
                      descriptionCategories: e.target.value,
                    }))
                  }
                />
                <div className={styles.list}>
                  {visibleDescCats.map((d) => (
                    <label key={d.id} className={styles.row}>
                      <input
                        type="checkbox"
                        checked={filters.descriptionCategoryId === d.id}
                        onChange={() =>
                          updateRelations((p) => ({
                            ...p,
                            descriptionCategoryId: toggleSingle(
                              p.descriptionCategoryId,
                              d.id,
                            ),
                          }))
                        }
                      />
                      <span className={styles.caption}>{d.name}</span>
                    </label>
                  ))}
                  {visibleDescCats.length === 0 && (
                    <div className={styles.empty}>Ничего не найдено</div>
                  )}
                </div>
              </div>
            </div>
          </section>

          <section className={styles.group}>
            <button
              type="button"
              className={styles.sectionToggle}
              onClick={() => toggleSection("types")}
            >
              <span>Тип</span>
              <span className={chevronClass("types")}>▾</span>
            </button>

            <div className={bodyClass("types")}>
              <div className={styles.sectionBodyInner}>
                <div className={styles.smallText}>{types.length} вариантов</div>
                <input
                  className={styles.smallInput}
                  placeholder="Поиск типа..."
                  value={localSearch.types}
                  onChange={(e) =>
                    setLocalSearch((s) => ({ ...s, types: e.target.value }))
                  }
                />
                <div className={styles.list}>
                  {visibleTypes.map((t) => (
                    <label key={t.id} className={styles.row}>
                      <input
                        type="checkbox"
                        checked={filters.typeId === t.id}
                        onChange={() =>
                          updateRelations((p) => ({
                            ...p,
                            typeId: toggleSingle(p.typeId, t.id),
                          }))
                        }
                      />
                      <span className={styles.caption}>{t.name}</span>
                    </label>
                  ))}
                  {visibleTypes.length === 0 && (
                    <div className={styles.empty}>Ничего не найдено</div>
                  )}
                </div>
              </div>
            </div>
          </section>

          <section className={styles.group}>
            <button
              type="button"
              className={styles.sectionToggle}
              onClick={() => toggleSection("brands")}
            >
              <span>Бренд</span>
              <span className={chevronClass("brands")}>▾</span>
            </button>

            <div className={bodyClass("brands")}>
              <div className={styles.sectionBodyInner}>
                <div className={styles.smallText}>
                  {brands.length} вариантов
                </div>
                <input
                  className={styles.smallInput}
                  placeholder="Поиск бренда..."
                  value={localSearch.brands}
                  onChange={(e) =>
                    setLocalSearch((s) => ({ ...s, brands: e.target.value }))
                  }
                />
                <div className={styles.list}>
                  {visibleBrands.map((b) => (
                    <label key={b.id} className={styles.row}>
                      <input
                        type="checkbox"
                        checked={filters.brandId === b.id}
                        onChange={() =>
                          updateRelations((p) => ({
                            ...p,
                            brandId: toggleSingle(p.brandId, b.id),
                          }))
                        }
                      />
                      <span className={styles.caption}>{b.name}</span>
                    </label>
                  ))}
                  {visibleBrands.length === 0 && (
                    <div className={styles.empty}>Ничего не найдено</div>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>

        <footer className={styles.footer}>
          <button
            type="button"
            onClick={resetFilters}
            className={styles.resetBtn}
          >
            Сбросить
          </button>
          <button
            type="button"
            onClick={applyFilters}
            className={styles.applyBtn}
          >
            Найти
          </button>
        </footer>
      </aside>
    </div>
  );
}
