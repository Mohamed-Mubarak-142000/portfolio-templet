"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { TocItem } from "@/lib/toc";

export default function ArticleToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string | undefined>(items[0]?.id);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (!headings.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-96px 0px -70% 0px", threshold: 0 },
    );

    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [items]);

  if (!items.length) return null;

  return (
    <nav
      dir="rtl"
      aria-label="محتويات المقال"
      className="max-h-[calc(100vh-9rem)] overflow-y-auto pe-1"
    >
      <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-text-muted">
        المحتويات
      </p>
      <ul className="space-y-0.5">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById(item.id)
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                style={{
                  borderInlineStart: isActive
                    ? "2px solid #7C3AED"
                    : "2px solid transparent",
                }}
                className={cn(
                  "block py-1.5 ps-3 text-[13px] leading-snug transition-colors duration-200",
                  isActive
                    ? "font-medium text-accent-light"
                    : "text-text-secondary hover:text-white",
                )}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
