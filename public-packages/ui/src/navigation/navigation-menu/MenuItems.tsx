import "./menu-items.css";

import type { ComponentProps, ElementType, ReactNode } from "react";

import { Button } from "../../actions/button";
import { cn } from "../../styles/cn";

export type MenuItemsItem = {
  label: string;
  /** Shorter text for the `tabs` layout on narrow screens, where three tabs share a row. */
  shortLabel?: string;
  /** Destination. Items without one render a button and call `onSelect`. */
  href?: string;
  /** Marks the item for the current page with `aria-current`. */
  active?: boolean;
  icon?: ReactNode;
  onSelect?: () => void;
};

export type MenuItemsProps = Omit<ComponentProps<"ul">, "children"> & {
  /** Names the list for assistive technology, such as "Portfolio sections". */
  "aria-label": string;
  items: MenuItemsItem[];
  /**
   * `horizontal` fits a navbar; `vertical` fits a sheet or sidebar. `tabs` switches between the
   * views of one page: equal tabs in a card, stacked in rows of two or three when space is tight.
   */
  layout?: "horizontal" | "vertical" | "tabs";
  /** Link component the host passes in, such as a router link. Defaults to a plain anchor. */
  linkAs?: ElementType;
};

const layoutClass = {
  horizontal: "flex flex-wrap items-center gap-1.5",
  tabs: "menu-items-tabs grid w-full gap-xs rounded-xl border border-transparent p-xs @4xl:auto-cols-fr @4xl:grid-flow-col @4xl:grid-cols-none",
  vertical: "flex w-full flex-col gap-xs",
};

const compactItemClass =
  "inline-flex h-8 items-center gap-xs rounded-lg px-sm text-[length:calc(0.8125rem*var(--text-scale))] leading-5 hover:bg-muted [&_svg]:size-4";

const itemLayoutClass = {
  horizontal: compactItemClass,
  tabs: "flex size-full min-h-16 min-w-0 flex-col items-center justify-center gap-xs rounded-lg border border-transparent px-s py-xs text-center text-sm leading-normal font-medium not-aria-[current=page]:hover:bg-muted @4xl:min-h-12 @4xl:flex-row @4xl:gap-s [&_svg]:size-5 [&_svg]:shrink-0",
  vertical: cn(compactItemClass, "w-full justify-center text-sm"),
};

/** A flat list of links for a navbar, a mobile panel or a tab row. Each item shows the current page. */
export function MenuItems({
  "aria-label": label,
  items,
  layout = "horizontal",
  linkAs,
  className,
  ...props
}: MenuItemsProps) {
  const Link: ElementType = linkAs ?? "a";
  const tabs = layout === "tabs";

  return (
    <nav aria-label={label} className={cn(tabs && "@container w-full")}>
      <ul
        className={cn(
          "list-none",
          layoutClass[layout],
          // Two or four tabs fill rows of two. Other counts use rows of three.
          tabs && (items.length === 2 || items.length === 4 ? "grid-cols-2" : "grid-cols-3"),
          className,
        )}
        data-layout={layout}
        data-slot="menu-items"
        {...props}
      >
        {items.map((item) => {
          const itemClass = cn(
            "text-muted-foreground transition-colors motion-duration-fast hover:text-foreground focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-ring",
            itemLayoutClass[layout],
            item.active && (tabs ? "text-foreground" : "bg-primary/12 font-medium text-primary"),
          );
          const content = (
            <>
              {item.icon}
              {tabs && item.shortLabel ? (
                <>
                  <span className="@4xl:hidden">{item.shortLabel}</span>
                  <span className="hidden @4xl:inline">{item.label}</span>
                </>
              ) : (
                item.label
              )}
            </>
          );
          return (
            <li className={cn(layout === "vertical" && "w-full")} key={item.label}>
              {item.href ? (
                <Link
                  aria-current={item.active ? "page" : undefined}
                  className={itemClass}
                  href={item.href}
                >
                  {content}
                </Link>
              ) : (
                <Button
                  aria-current={item.active ? "page" : undefined}
                  className={cn(itemClass, "cursor-pointer")}
                  onClick={item.onSelect}
                  type="button"
                  unstyled
                >
                  {content}
                </Button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
