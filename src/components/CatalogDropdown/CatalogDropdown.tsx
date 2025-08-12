"use client";

import * as React from "react";
import {
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
 
import styles from "./CatalogDropdown.module.css";
import { CatalogDropdownProps } from '@/types/сatalogDropdownProps';

export function CatalogDropdown({ title, items }: CatalogDropdownProps) {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className={styles.trigger}>
        {title}
      </NavigationMenuTrigger>

      <NavigationMenuContent className={styles.content}>
        <ul className={styles.list}>
          {items.map((item, index) => (
            <ListItem key={index} href={item.href} title={item.title} />
          ))}
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}

function ListItem({
  className,
  title,
  ...props
}: React.ComponentProps<"a"> & { title: string }) {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a className={cn(styles.listItem, className)} {...props}>
          {title}
        </a>
      </NavigationMenuLink>
    </li>
  );
}

ListItem.displayName = "ListItem";
