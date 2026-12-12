import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import IconButton from "@/components/ui/IconButton";
import { CATEGORIES, DEFAULT_CATEGORY } from "@/constants/categories";
import { cn } from "@/utils/cn";

const CategoryChips = ({
  items = CATEGORIES,
  active = DEFAULT_CATEGORY,
  onSelect,
}) => {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateArrows = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [updateArrows, items]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(updateArrows);
    observer.observe(el);
    return () => observer.disconnect();
  }, [updateArrows]);

  const scrollByAmount = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.7, behavior: "smooth" });
  };

  return (
    <div className="sticky top-14 z-40 w-full min-w-0 bg-white">
      <div className="relative flex min-w-0 items-center py-3">
        {canScrollLeft && (
          <div className="absolute left-0 z-10 flex h-full items-center bg-linear-to-r from-white from-70% to-transparent pr-6">
            <IconButton
              label="Scroll categories left"
              className="size-8"
              onClick={() => scrollByAmount(-1)}
            >
              <Icon name="chevronLeft" className="size-5" />
            </IconButton>
          </div>
        )}

        <ul
          ref={scrollRef}
          onScroll={updateArrows}
          className="flex min-w-0 flex-1 gap-3 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => {
            const isActive = active === item;
            return (
              <li key={item} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelect?.(item)}
                  className={cn(
                    "h-8 whitespace-nowrap rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600",
                    isActive
                      ? "bg-gray-900 text-white"
                      : "bg-gray-100 text-gray-900 hover:bg-gray-200",
                  )}
                >
                  {item}
                </button>
              </li>
            );
          })}
        </ul>

        {canScrollRight && (
          <div className="absolute right-0 z-10 flex h-full items-center bg-linear-to-l from-white from-70% to-transparent pl-6">
            <IconButton
              label="Scroll categories right"
              className="size-8"
              onClick={() => scrollByAmount(1)}
            >
              <Icon name="chevronRight" className="size-5" />
            </IconButton>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryChips;
