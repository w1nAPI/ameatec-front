"use client";

import * as React from "react";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { CatalogDropdown } from "../CatalogDropdown/CatalogDropdown";

import { catalogItems } from "@/data/dataCatalogItem";
import { brandItems } from "@/data/dataCatalogBrand";

import styles from "./MainMenu.module.css";  

export default function MainMenu() {
  return (
    <NavigationMenu className={styles.navigationMenu}>
      <NavigationMenuList>
        <CatalogDropdown title="Каталог" items={catalogItems} />

        <CatalogDropdown title="Бренды" items={brandItems} />

        <NavigationMenuItem>
          <Link href="/about" passHref legacyBehavior>
            <NavigationMenuLink
              className={cn(navigationMenuTriggerStyle(), styles.menuLink)}
            >
              О нас
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <Link href="/partners" passHref legacyBehavior>
            <NavigationMenuLink
              className={cn(navigationMenuTriggerStyle(), styles.menuLink)}
            >
              Партнеры
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <Link href="/blog" passHref legacyBehavior>
            <NavigationMenuLink
              className={cn(navigationMenuTriggerStyle(), styles.menuLink)}
            >
              Блог
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
