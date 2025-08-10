"use client";

import * as React from "react";
import {
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { CatalogDropdownProps } from "@/types/сatalogDropdownProps";

export function CatalogDropdown({ title, items }: CatalogDropdownProps) {
  return (
    <>
      <NavigationMenuItem className="sm:block hidden">
        <NavigationMenuTrigger className="text-white hover:bg-[#155a94] transition rounded-md">
          {title}
        </NavigationMenuTrigger>
        <NavigationMenuContent className="bg-white text-black shadow-lg max-w-[700px] p-4 rounded-lg">
          <ul className="flex flex-wrap gap-3 max-w-full">
            {items.map((item, index) =>
              item.isMain ? (
                <li
                  key={index}
                  className="flex-[1_1_200px] min-w-[180px] max-w-[220px]"
                >
                  <NavigationMenuLink asChild>
                    <a
                      className="flex flex-col justify-center rounded-lg p-3 no-underline hover:bg-[#e6f0fa] h-full"
                      href={item.href}
                    >
                      <div className="text-base font-semibold text-[#1D74BF] break-words">
                        {item.title}
                      </div>
                    </a>
                  </NavigationMenuLink>
                </li>
              ) : (
                <ListItem
                  key={index}
                  href={item.href}
                  title={item.title}
                  className="flex-[1_1_150px] min-w-[140px] max-w-[180px]"
                />
              )
            )}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>

 
    </>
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
        <a
          className={cn(
            "hover:bg-[#e6f0fa] block text-[#1D74BF] select-none border border-transparent p-2 text-sm font-semibold transition-colors break-words rounded-sides",
            className
          )}
          {...props}
        >
          {title}
        </a>
      </NavigationMenuLink>
    </li>
  );
}

ListItem.displayName = "ListItem";
