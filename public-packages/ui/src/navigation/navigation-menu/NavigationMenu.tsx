"use client";

import type { ComponentProps } from "react";

import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui";

import { cn } from "../../styles/cn";
import { navigationMenuShadow } from "../menu-styles";

export type NavigationMenuProps = ComponentProps<typeof NavigationMenuPrimitive.Root> & {
  /** Names the menu for assistive technology, such as "Main". */
  "aria-label": string;
  /** Shows open panels in one shared viewport under the bar. Turn it off to open panels inline. */
  viewport?: boolean;
};

/**
 * The top-level menu bar. Items open their panels with the pointer, Enter or Space, and Radix
 * keeps arrow-key movement and Escape handling.
 */
export function NavigationMenu({
  children,
  className,
  viewport = true,
  ...props
}: NavigationMenuProps) {
  return (
    <NavigationMenuPrimitive.Root
      className={cn(
        "relative flex w-fit max-w-full items-center justify-start max-lg:w-full",
        // Radix positions inline panels against its wrapper around the list, which hugs the triggers.
        !viewport && "max-lg:[&>div]:w-full",
        className,
      )}
      data-slot="navigation-menu"
      data-viewport={viewport}
      {...props}
    >
      <NavigationMenuPrimitive.List className="flex max-w-full list-none flex-wrap items-center">
        {children}
      </NavigationMenuPrimitive.List>
      {viewport ? (
        <div className="absolute top-full left-0 isolate z-50 flex w-full justify-start">
          <NavigationMenuPrimitive.Viewport
            className={cn(
              // Radix measures the content. A border would subtract two pixels and force scrolling.
              "relative mt-sm h-(--radix-navigation-menu-viewport-height) w-(--radix-navigation-menu-viewport-width) max-h-[calc(100dvh-6rem)] max-w-[calc(100vw-2rem)] max-lg:w-full max-lg:max-w-full shrink-0 origin-top overflow-x-hidden overflow-y-auto overscroll-contain rounded-2xl inset-ring inset-ring-border bg-popover text-popover-foreground motion-fade",
              navigationMenuShadow,
            )}
            data-slot="navigation-menu-viewport"
          />
        </div>
      ) : null}
    </NavigationMenuPrimitive.Root>
  );
}
