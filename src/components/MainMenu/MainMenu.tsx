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

export default function MainMenu() {
  return (
    <NavigationMenu className="z-50 bg-[#1D74BF] text-white rounded-lg p-2">
      <NavigationMenuList>
        <CatalogDropdown title="Каталог" items={catalogItems} />

        <CatalogDropdown title="Бренды" items={catalogItems} />
        <NavigationMenuItem>
          <Link href="/about" passHref legacyBehavior>
            <NavigationMenuLink
              className={cn(
                navigationMenuTriggerStyle(),
                "text-white hover:bg-[#155a94] rounded-md"
              )}
            >
              О нас
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>


        <NavigationMenuItem>
          <Link href="/partners" passHref legacyBehavior>
            <NavigationMenuLink
              className={cn(
                navigationMenuTriggerStyle(),
                "text-white hover:bg-[#155a94] rounded-md"
              )}
            >
              Партнеры
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <Link href="/blog" passHref legacyBehavior>
            <NavigationMenuLink
              className={cn(
                navigationMenuTriggerStyle(),
                "text-white hover:bg-[#155a94] rounded-md"
              )}
            >
              Блог
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
